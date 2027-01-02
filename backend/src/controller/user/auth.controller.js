const bcrypt = require("bcryptjs");
const userModel = require("../../models/user/user.model");
const jwt = require("jsonwebtoken");
const blacklistTokenModel = require("../../models/user/token.model");
const { redisClient } = require("../../config/redis");
const userCache = require("../../cache/user.cache");
const authRedisService = require("../../services/redis.service");
const hash = require("../../utils/hash.utils");
const { emailQueue } = require("../../broker/email.queue");
const { getCookieOptions } = require("../../utils/cookieOptions");
const generateUsername = require("../../utils/helpers/generateUsername");
const logger = require("../../config/logger");
const formateUserData = require("../../utils/helpers/formatUser");
const configRateLimiter = require("../../config/rateLimiter.config");
const crypto = require("crypto");

/**
 * @route POST api/v1/auth/register
 * @desc Register a new user and return JWT token in cookie
 * @access Public
 */
async function registerController(req, res) {
  const cookieOptions = getCookieOptions(req);
  const {
    fullname: { firstname, lastname },
    email,
    password,
  } = req.body;

  const isAlreadyExist = await userModel.findOne({
    email,
  });

  if (isAlreadyExist) {
    return res.status(400).json({
      message: "User already exist !",
    });
  }

  const username = await generateUsername(email);

  // Hash the password
  const genSalt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, genSalt);

  // Create user
  const user = await userModel.create({
    fullname: {
      firstname,
      lastname,
    },
    username,
    email,
    password: hashedPassword,
    plan: {
      type: "FREE",
      startDate: new Date(),
      expiry: null,
      payment: null,
      razorpaySubscriptionId: null,
    },
  });

  // Send welcome email (controller will catch any errors)
  await emailQueue.add("WELCOME", {
    type: "WELCOME",
    email: user.email,
    firstname: user.fullname.firstname,
  });

  await emailQueue.add(
    "UPGRADE_NUDGE",
    {
      type: "UPGRADE_NUDGE",
      email: user.email,
      firstname: user.fullname.firstname,
      userId: user._id,
    },
    {
      delay: 2 * 24 * 60 * 60 * 1000, // After 2 days
      jobId: `upgrade-nudge-${user._id}`, // duplicate prevent
    },
  );

  // Generate access token
  const accessToken = jwt.sign(
    { id: user._id, role: user.role, isEmailVerified: user.isEmailVerified },
    process.env.JWT_SECRET,
    { expiresIn: "15m" },
  );

  // Generate refresh token
  const refreshToken = jwt.sign(
    { id: user._id, role: user.role, isEmailVerified: user.isEmailVerified },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" },
  );

  // Store refresh token in Redis
  const { sessionId } = await authRedisService.setRefreshToken(
    user._id.toString(),
    refreshToken,
    req,
  );

  res.cookie("refreshToken", refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.cookie("sessionId", sessionId, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    message: "User registered successfully",
    user: {
      id: user._id,
      fullname: user.fullname,
      email: user.email,
      username: user.username,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      isActive: user.isActive,
      plan: {
        type: user.plan.type,
        expiry: user.plan.expiry,
      },
      twoFactorEnabled: user.twoFactorAuth.enabled,
      emailOtpEnabled: user.loginSecurity.emailOtpEnabled,
    },
    accessToken: accessToken,
  });
}

/**
 * @route POST api/v1/auth/login
 * @desc Login user and return JWT token in cookie
 * @access Public
 */
async function loginController(req, res) {
  const email = req.body.email?.trim().toLowerCase();
  const { password } = req.body;

  try {
    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare the provided password with the hashed password in the database
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid password !",
      });
    }

    if (user.twoFactorAuth?.enabled) {
      await redisClient.del(`login:otp:${user._id}`);

      // Generate a temporary token with 2FA claim and short expiry (e.g., 5 minutes)
      const tempToken = jwt.sign(
        {
          id: user._id,
          twoFactorPending: true,
        },
        process.env.JWT_SECRET,
        { expiresIn: "5m" },
      );

      await redisClient.set(`2fa:pending:${user._id}`, tempToken, "EX", 5 * 60);

      return res.status(200).json({
        success: true,
        twoFactorRequired: true,
        message: "Authenticator code required",
        tempToken,
      });
    }

    const otp = hash.generateOTP();
    const hashedOtp = hash.hashKey(otp);

    await redisClient.set(`login:otp:${user._id}`, hashedOtp, "EX", 5 * 60);
    await emailQueue.add("LOGIN_OTP", {
      type: "LOGIN_OTP",
      email: user.email,
      firstname: user.fullname.firstname,
      otp,
    });

    return res.status(200).json({
      success: true,
      message:
        "If the credentials are valid, a verification code has been sent. Please check your email.",
      twoFactorRequired: false,
      requiresVerification: true,
    });
  } catch (err) {
    logger.error("Login error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * @route POST api/v1/auth/verify-login-otp
 * @desc Verify the OTP sent to user's email during login
 * @access Public
 */
async function verifyLoginOtpController(req, res) {
  const cookieOptions = getCookieOptions(req);
  const email = req.body.email?.trim().toLowerCase();
  const { otp } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or OTP",
      });
    }

    if (user.twoFactorAuth?.enabled) {
      return res.status(400).json({
        success: false,
        message: "Use your authenticator app to verify login",
      });
    }

    const otpKey = `login:otp:${user._id}`;
    const storedHashedOtp = await redisClient.get(otpKey);
    if (!storedHashedOtp) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or invalid",
      });
    }

    const isOtpValid = typeof otp === "string" && hash.verifyOTP(otp, storedHashedOtp);

    if (!isOtpValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    const consumed = await redisClient.eval(
      "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) else return 0 end",
      1,
      otpKey,
      storedHashedOtp,
    );
    if (!consumed) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or invalid",
      });
    }

    // Reset login attempts after successful OTP verification
    await configRateLimiter.resetLoginAttempts(email);

    // OTP is valid, proceed to generate tokens
    const accessToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      },
    );

    // Generate refresh token
    const refreshToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
      },
      process.env.JWT_REFRESH_SECRET,
      {
        expiresIn: "7d",
      },
    );

    // Store refresh token in Redis
    const { sessionId } = await authRedisService.setRefreshToken(
      user._id.toString(),
      refreshToken,
      req,
    );

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.cookie("sessionId", sessionId, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const ip =
      (req.headers["x-forwarded-for"] || "").toString().split(",")[0].trim() ||
      req.socket.remoteAddress ||
      "Unknown";
    const userAgent = req.headers["user-agent"] || "Unknown";

    await emailQueue.add("LOGIN", {
      type: "LOGIN",
      email: user.email,
      firstname: user.fullname.firstname,
      meta: {
        ip,
        userAgent,
        time: new Date().toISOString(),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: formateUserData(user),
      accessToken,
    });
  } catch (err) {
    logger.error("verifyLoginOtpController error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * @route POST api/v1/auth/resend-login-otp
 * @desc Resend the OTP sent to user's email during login
 * @access Public
 */
async function resendLoginOtpController(req, res) {}

/***
 * @route POST api/auth/logout
 * @desc Clear token from user cookies and add token to blacklist
 * @access Private
 */
async function logoutController(req, res) {
  const cookieOptions = getCookieOptions(req);
  if (!req.user) {
    return res.status(401).json({
      message: "Unauthorized user",
    });
  }

  const accessToken = req.headers.authorization?.split(" ")[1];
  const sessionId = req.cookies.sessionId;
  const userId = req.user._id.toString();

  if (!accessToken || !sessionId) {
    return res.status(401).json({
      message: "Unauthorized token",
    });
  }

  try {
    let decoded;
    try {
      decoded = accessToken
        ? jwt.verify(accessToken, process.env.JWT_SECRET)
        : null;
    } catch (err) {
      await authRedisService.deleteRefreshToken(userId, sessionId);
      res.clearCookie("refreshToken", cookieOptions);
      res.clearCookie("sessionId", cookieOptions);
      return res.status(200).json({ success: true, message: "Logged out" });
    }

    const ttl = decoded.exp - Math.floor(Date.now() / 1000);

    if (ttl > 0) {
      await redisClient.set(`blacklist:${accessToken}`, "blacklist", "EX", ttl);
    }

    await authRedisService.deleteRefreshToken(userId, sessionId);
    blacklistTokenModel.create({
      token: accessToken,
      expiresAt: new Date(decoded.exp * 1000),
    });

    res.clearCookie("refreshToken", cookieOptions);
    res.clearCookie("sessionId", cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
}

/**
 * @route PATCH api/v1/auth/me/update-username
 * @desc Update the username of the currently logged-in user
 * @access Private
 */
const RESERVED = ["admin", "support", "api", "login", "register", "me"];
const USERNAME_REGEX = /^[a-z0-9._]{3,20}$/;
async function updateUsernameController(req, res) {
  const userId = req.user?._id;
  const username = (req.body.username || "").trim().toLowerCase();

  if (!userId) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  if (RESERVED.includes(username)) {
    return res
      .status(400)
      .json({ success: false, message: "This username is not allowed" });
  }

  try {
    const user = await userModel.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (user.username === username) {
      return res.json({
        success: true,
        message: "Username already set",
        user: formatUser(user),
      });
    }

    if (user.usernameChangedAt) {
      const nextChangeAt = new Date(user.usernameChangedAt);
      nextChangeAt.setDate(nextChangeAt.getDate() + 30);

      if (new Date() < nextChangeAt) {
        return res.status(403).json({
          success: false,
          message: "Username can be changed once in 30 days",
          nextChangeAt,
        });
      }
    }

    user.username = username;
    user.usernameChangedAt = new Date();
    await user.save();

    return res.json({
      success: true,
      message: "Username updated successfully",
      user: formatUser(user),
    });
  } catch (err) {
    logger.error("updateUsernameController error:", err);
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ success: false, message: "Username already taken" });
    }
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
}

/**
 * @route GET api/v1/auth/check-username/:username
 * @desc Check if a username is available for the currently logged-in user
 * @access Private
 */
async function checkUsernameAvailabilityController(req, res) {
  const username = (req.query.username || "").trim().toLowerCase();

  if (
    !USERNAME_REGEX.test(username) ||
    username.startsWith(".") ||
    username.endsWith(".") ||
    username.includes("..")
  ) {
    return res.json({
      success: true,
      available: false,
      message: "Invalid username format",
    });
  }

  if (RESERVED.includes(username)) {
    return res.json({
      success: true,
      available: false,
      message: "This username is not allowed",
    });
  }

  try {
    const exist = await userModel.exists({
      username,
      _id: { $ne: req.user._id },
    });

    return res.json({
      success: true,
      available: !exist,
      message: exist ? "Username already taken" : "Username available",
    });
  } catch (err) {
    logger.error("checkUsernameAvailabilityController error:", err);
    return res
      .status(500)
      .json({
        success: false,
        available: false,
        message: "Internal server error",
      });
  }
}

/**
 * @route GET api/auth/get-me
 * @desc Get current logged in user details
 * @access Private
 */

async function getMeController(req, res) {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  try {
    // 1. Cache first
    const cachedUser = await userCache.getUserCache(userId);

    if (cachedUser) {
      // fire-and-forget (non-blocking)
      void userCache.refreshUserCacheTTL(userId);

      return res.status(200).json({
        success: true,
        data: cachedUser,
      });
    }

    // 2. DB query
    const user = await userModel
      .findById(userId)
      .select(
        "email username fullname role createdAt plan twoFactorAuth.enabled isEmailVerified googleId",
      )
      .lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 3. Prepare response (single source)
    const response = {
      _id: user._id,
      email: user.email,
      username: user.username,
      fullname: user.fullname,
      role: user.role,
      createdAt: user.createdAt,
      isEmailVerified: user.isEmailVerified,
      googleId: user.googleId,
      twoFactorAuth: {
        enabled: user?.twoFactorAuth?.enabled || false,
      },
      plan: user.plan || null,
    };

    // 4. Set cache
    userCache.setUserCache(userId, response);

    return res.status(200).json({
      success: true,
      data: response,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

/**
 * @route POST api/auth/refresh-token
 * @desc Refresh access token using refresh token
 * @access Private
 */
async function refreshTokenController(req, res) {
  const cookieOptions = getCookieOptions(req);
  const { refreshToken, sessionId } = req.cookies;

  const sendLoggedOut = () => {
    res.clearCookie("refreshToken", cookieOptions);
    res.clearCookie("sessionId", cookieOptions);
    return res.status(200).json({
      success: true,
      message: "USER_NOT_LOGGED_IN",
      data: { user: null },
    });
  };

  // No cookies means the user is not logged in (normal on app startup)
  if (!refreshToken || !sessionId) return sendLoggedOut();

  try {
    const { id: userId, role } = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET,
    );

    const user = await userModel.findById(userId).select("name email role");
    if (!user) return sendLoggedOut();

    const payload = { id: userId, role };

    const newAccessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });
    const newRefreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
      expiresIn: "7d",
      jwtid: crypto.randomUUID(),
    });

    const result = await authRedisService.rotateRefreshToken(
      userId,
      sessionId,
      refreshToken,
      newRefreshToken,
      req,
    );

    if (result === "MISSING" || result === "INVALID") return sendLoggedOut();

    // On GRACE, cookies stay unchanged
    if (result === "ROTATED") {
      const options = { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 };
      res.cookie("refreshToken", newRefreshToken, options);
      res.cookie("sessionId", sessionId, options);
    }

    return res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      accessToken: newAccessToken,
      data: { user },
    });
  } catch (error) {
    if (["TokenExpiredError", "JsonWebTokenError"].includes(error.name)) {
      return sendLoggedOut();
    }

    console.error("Refresh token error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Something went wrong" });
  }
}
/**
 * @route GET api/auth/verify-email/:token
 * @desc Verify user's email using the token sent in verification email
 * @access Public
 */
async function verifyEmailController(req, res) {
  const { token } = req.params;

  try {
    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Verification token is required",
      });
    }

    const hashedToken = hash.hashToken(token);

    const key = `emailVerification:${hashedToken}`;
    const userId = await redisClient.get(key);

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    await userModel.findByIdAndUpdate(userId, { isEmailVerified: true });
    await redisClient.del(key);

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (err) {
    console.error("verifyEmail error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * @route POST api/auth/send-verification-email
 * @desc Send email verification link to user's email
 * @access Public
 * */
async function sendVerificationEmailController(req, res) {
  const { email } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    const verificationToken = hash.generateVerificationToken();
    const hashedToken = hash.hashToken(verificationToken);

    // Store hashed token in Redis with 24 hour TTL
    const key = `emailVerification:${hashedToken}`;
    await redisClient.set(key, user._id.toString(), "EX", 24 * 60 * 60);

    // Send verification email with link to verify email address
    const verificationLink = `${process.env.FRONTEND_URL}/api/auth/verify-email/${verificationToken}`;

    // Send email (controller will catch any errors)
    await emailQueue.add("VERIFICATION_EMAIL", {
      type: "VERIFICATION_EMAIL",
      email: user.email,
      firstname: user.fullname.firstname,
      verificationLink,
    });

    return res.status(200).json({
      success: true,
      message: "Verification email sent. Please check your inbox.",
    });
  } catch (err) {
    console.error("sendVerificationEmailController error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * @route POST api/auth/resend-verification-email
 * @desc Resend email verification link to user's email
 * @access Public
 * */
async function resendVerificationEmailController(req, res) {
  const { email } = req.body;

  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    const existKey = await redisClient.keys(
      `emailVerification:*:${user._id.toString()}`,
    );
    for (const key of existKey) {
      const storedUserId = await redisClient.get(key);
      if (storedUserId === user._id.toString()) {
        await redisClient.del(key);
        break;
      }
    }

    const verificationToken = hash.generateVerificationToken();
    const hashedToken = hash.hashToken(verificationToken);

    const key = `emailVerification:${hashedToken}`;
    await redisClient.set(key, user._id.toString(), {
      EX: 24 * 60 * 60, // 24 hours
    });

    const verificationLink = `${process.env.FRONTEND_URL}/api/auth/verify-email/${verificationToken}`;

    // ✅ Send email (controller will catch any errors)
    await emailQueue.add("VERIFICATION_EMAIL", {
      type: "VERIFICATION_EMAIL",
      email: user.email,
      firstname: user.fullname.firstname,
      verificationLink,
    });

    return res.status(200).json({
      success: true,
      message: "Verification email resent. Please check your inbox.",
    });
  } catch (err) {
    console.error("resendVerificationEmailController error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * @route GET api/auth/google/callback
 * @desc Handle Google OAuth callback and issue JWT token
 * @access Public
 * */
async function googleAuthController(req, res) {
  try {
    const cookieOptions = getCookieOptions(req);

    const user = req.user;

    const frontendUrl =
      process.env.FRONTEND_URL?.split(",")[0].trim() || "http://localhost:5173";

    // Access Token
    const accessToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      },
    );

    // Refresh Token
    const refreshToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_REFRESH_SECRET,
      {
        expiresIn: "7d",
      },
    );

    // Store refresh token in Redis
    const { sessionId } = await authRedisService.setRefreshToken(
      user._id.toString(),
      refreshToken,
      req,
    );

    // Store cookies
    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.cookie("sessionId", sessionId, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Redirect with ONLY access token
    return res.redirect(`${frontendUrl}/oauth-success?token=${accessToken}`);
  } catch (err) {
    console.error("googleCallback error:", err);

    const frontendUrl =
      process.env.FRONTEND_URL?.split(",")[0].trim() || "http://localhost:5173";

    return res.redirect(`${frontendUrl}/login?error=server_error`);
  }
}

module.exports = {
  registerController,
  loginController,
  logoutController,
  getMeController,
  refreshTokenController,
  verifyEmailController,
  sendVerificationEmailController,
  resendVerificationEmailController,
  googleAuthController,
  updateUsernameController,
  checkUsernameAvailabilityController,
  verifyLoginOtpController,
};
