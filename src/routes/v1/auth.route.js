const express = require("express");
const validate = require("../../middlewares/validate");
const authMiddleware = require("../../middlewares/auth");
const authValidation = require("../../validations/auth.validation");
const authController = require("../../controllers/auth.controller");

const router = express.Router();

// 1. Public route: App submits Firebase Token here to log in or register
router.post(
  "/otp-login",
  validate(authValidation.otpLogin),
  authController.otpLogin
);

// 2. Protected route: App completes profile setup using Option A's access token
router.patch(
  "/setup-profile",
  authMiddleware(), // Passport-jwt checks the temporary Bearer token here
  validate(authValidation.profileSetup),
  authController.profileSetup
);

// 3. Public session routes
router.post("/logout", validate(authValidation.logout), authController.logout);
router.post(
  "/refresh-tokens",
  validate(authValidation.refreshAuthTokens),
  authController.refreshAuthTokens
);

module.exports = router;
