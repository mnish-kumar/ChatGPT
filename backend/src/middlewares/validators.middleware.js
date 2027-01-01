const { body, validationResult } = require("express-validator");
const userModel = require("../models/user/user.model");

const validateError = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Registration validators
const registerValidators = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isString()
    .withMessage("Email must be a string")
    .isEmail()
    .withMessage("Invalid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number"),
  body("fullname.firstname")
    .isString()
    .notEmpty()
    .isLength({ min: 2 })
    .withMessage("First name is required"),
  body("fullname.lastname")
    .isString()
    .notEmpty()
    .isLength({ min: 2 })
    .withMessage("Last name is required"),

  body("email").custom(async (email) => {
    const user = await userModel.findOne({ email });
    if (user) {
      throw new Error("Email already in use");
    }
  }),

  validateError,
];

// Login validators
const loginValidators = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isString()
    .withMessage("Email must be a string")
    .isEmail()
    .withMessage("Invalid email address"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isString()
    .withMessage("Password must be a string"),

  validateError,
];

const verifyLoginOtpValidators = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email address")
    .toLowerCase(),
  body("otp")
    .isString()
    .withMessage("OTP must be a string")
    .matches(/^\d{6}$/)
    .withMessage("OTP must be 6 digits"),
  validateError,
];

// Update Username validators
const updateUsernameValidators = [
  body("username")
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Username is required")
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters")
    .not().matches(/^\.|\.$|\.\./).withMessage("Username cannot start/end with dot or have double dot")
    .matches(/^[a-z0-9._]+$/).withMessage("Only letters, numbers, dot and underscore allowed"),

  validateError,
];

// Request Password Reset validators
const requestPasswordResetValidators = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .toLowerCase(),

  validateError,
];

// Verify Reset token validators
const verifyResetTokenValidators = [
  body("token")
    .notEmpty()
    .withMessage("Reset token is required")
    .isLength({ min: 64, max: 64 })
    .withMessage("Invalid token format"),
  body("id")
    .notEmpty()
    .withMessage("User ID is required")
    .isMongoId()
    .withMessage("Invalid user ID format"),
  validateError,
];

// Reset Password validators
const resetPasswordValidators = [
  body("token").notEmpty().withMessage("Reset token is required"),
  body("newPassword")
    .notEmpty()
    .withMessage("New password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number")
    .matches(/[@$!%*?&]/)
    .withMessage("Must contain at least one special character"),

  body("confirmPassword")
    .notEmpty()
    .withMessage("Confirm password is required")
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),

  validateError,
];

// Send Verification Email validators
const sendVerificationEmailValidators = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .toLowerCase(),
  validateError,
];

module.exports = {
  registerValidators,
  loginValidators,
  verifyLoginOtpValidators,
  requestPasswordResetValidators,
  verifyResetTokenValidators,
  resetPasswordValidators,
  sendVerificationEmailValidators,
  validateError,
  updateUsernameValidators,
};
