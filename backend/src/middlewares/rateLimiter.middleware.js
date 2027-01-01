const configRateLimiter = require("../config/rateLimiter.config");
const { getClientIP, toManyRequest } = require("../utils/helpers/rateLimit.helper");
const hashKey = require("../utils/hash.utils");
const logger = require("../config/logger");

const loginRateLimiter = async (req, res, next) => {
  const ip = getClientIP(req);
  const rawEmail = (req.body?.email || "unknown_user").toLowerCase().trim();
  const userKey = hashKey.hashKey(rawEmail);
  try {
    // Consume points for IP
    await configRateLimiter.loginByIP.consume(ip);

    // Consume points for User
    await configRateLimiter.loginByUser.consume(userKey);

    return next();
  } catch (err) {
    if (err instanceof Error) {
      logger.error("[RateLimit] Redis/system error on login:", err);

      return res.status(503).json({
        success: false,
        message: "Authentication service temporarily unavailable. Please try again shortly.",
      });
    }

    return toManyRequest(
      res,
      err,
      "Too many login attempts. Please try again later.",
    );
  }
};

const registerRateLimiter = async (req, res, next) => {
  const ip = getClientIP(req);
  try {
    await configRateLimiter.registerByIP.consume(ip);
    return next();
  } catch (err) {
    if (err instanceof Error) {
      logger.error("[RateLimit] Redis/system error on register:", err);
      return res.status(503).json({
        success: false,
        message: "Registration service temporarily unavailable. Please try again shortly.",
      });
    }


    return toManyRequest(
      res,
      err,
      "Too many registration attempts. Try again later."
    );
  }
};

const meRateLimiter = async (req, res, next) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  try {
    await configRateLimiter.userProfileLimiter.consume(userId);

    return next();
  } catch (err) {
    if (err instanceof Error) {
      logger.error("[RateLimit] Redis error:", err.message);

      return res.status(503).json({
        success: false,
        message: "Rate limiting service unavailable.",
      });
    }

    return toManyRequest(
      res,
      err,
      "Too many profile requests. Try again later."
    );
  }
};

const checkUsernameRateLimiter = async (req, res, next) => {
  const username = (req.query.username || "").trim().toLowerCase();

  try {
    await configRateLimiter.checkUsernameRateLimiter.consume(username);
    return next();
  } catch (err) {
    if (err instanceof Error) {
      logger.error("[RateLimit] Redis/system error on check username:", err);
      return res.status(503).json({
        success: false,
        message: "Username check service temporarily unavailable. Please try again shortly.",
      });
    }

    return toManyRequest(
      res,
      err,
      "Too many username check attempts. Try again later."
    );
  }
}

const globalAPIRateLimiter = async (req, res, next) => {
  const ip = getClientIP(req);

  try {
    await configRateLimiter.globalAPIByIP.consume(ip);
    next();
  } catch (err) {
    if (err instanceof Error) {
      logger.error("[RateLimit] Redis/system error on global API:", err);
      // Fail-open: degraded protection is acceptable here
      return next();
    }

    return toManyRequest(
      res,
      err,
      "Too many requests. Try again later."
    );
  }
};

const passwordResetRateLimiter = async (req, res, next) => {
  try {
    const ip = getClientIP(req);
    await configRateLimiter.passwordResetLimiter.consume(ip);
    next();
  }catch (err) {
    return res.status(429).json({
      success: false,
      message: "Too many password reset attempts. Try again after 1 hour.",
    });
  }
}

const emailVerificationRateLimiter = async (req, res, next) => {
  try {
    await configRateLimiter.emailVerificationLimiter.consume(req.ip);
    next();
  } catch (err) {
    return res.status(429).json({
      success: false,
      message: "Too many email verification requests. Try again after 1 hour.",
    });
  }
}

const twoFactorRateLimiter = async (req, res, next) => {
  try {
    await configRateLimiter.twoFactorLimiter.consume(req.ip);
    next();
  } catch (err) {
    return res.status(429).json({
      success: false,
      message: "Too many 2FA attempts. Try again later.",
    });
  }
}

const chatRoomCreateRateLimiter = async (req, res, next) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "User ID is required for rate limiting.",
    });
  }

  try {
    await configRateLimiter.chatRoomCreateLimiter.consume(userId);
    next();
  } catch (err) {
     if (err instanceof Error) {
      logger.error("[RateLimit] chat room create error:", err.message);
      return res.status(503).json({ 
        success: false, 
        message: "Service unavailable." 
      });
    }
    
    return toManyRequest(res, err, "Too many chat room creation attempts. Try again later.");
  }
}

module.exports = {
  loginRateLimiter,
  registerRateLimiter,
  globalAPIRateLimiter,
  passwordResetRateLimiter,
  emailVerificationRateLimiter,
  twoFactorRateLimiter,
  chatRoomCreateRateLimiter,
  meRateLimiter,
  checkUsernameRateLimiter
};
