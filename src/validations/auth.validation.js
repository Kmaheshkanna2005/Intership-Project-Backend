const Joi = require('joi');

/**
 * Validation schema for logging in via Firebase OTP
 */
const otpLogin = {
  body: Joi.object().keys({
    firebaseToken: Joi.string()
      .required()
      .messages({
        'string.base': 'Firebase token must be a string text value',
        'any.required': 'Firebase token is mandatory to verify identity',
      }),
  }),
};

/**
 * Validation schema for completing the user profile step from Figma
 */
const profileSetup = {
  body: Joi.object().keys({
    name: Joi.string()
      .required()
      .trim()
      .min(2)
      .max(50)
      .messages({
        'string.min': 'Name should be at least 2 characters long',
        'any.required': 'Name field is required',
      }),
    gender: Joi.string()
      .required()
      .valid('Male', 'Female', 'Other')
      .messages({
        'any.only': 'Gender must be either Male, Female, or Other',
      }),
    role: Joi.string()
      .required()
      .valid('client', 'artist')
      .messages({
        'any.only': 'Role must be either client or artist to define account view',
      }),
  }),
};

/**
 * Validation schema for logging out
 */
const logout = {
  body: Joi.object().keys({
    refreshToken: Joi.string().required(),
  }),
};

/**
 * Validation schema for token refreshes
 */
const refreshAuthTokens = {
  body: Joi.object().keys({
    refreshToken: Joi.string().required(),
  }),
};

module.exports = {
  otpLogin,
  profileSetup,
  logout,
  refreshAuthTokens,
};