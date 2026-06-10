const Joi = require('joi');

const registerArtistProfile = {
  body: Joi.object().keys({
    gender: Joi.string().required().valid('Male', 'Female', 'Other'),
    fullAddress: Joi.string().required().max(500),
    city: Joi.string().required(),
    documents: Joi.object().keys({
      aadharCard: Joi.string().required().uri(),
      panCard: Joi.string().required().uri(),
      certification: Joi.string().required().uri(),
    }),
    courseInfo: Joi.object().keys({
      courseName: Joi.string().required(),
      institution: Joi.string().required(),
      yearCompleted: Joi.number().required().integer().min(1900).max(new Date().getFullYear()),
    }),
  }),
};

const getArtistProfile = {
  params: Joi.object().keys({
    artistId: Joi.string().required().custom((value, helpers) => {
      if (!value.match(/^[0-9a-fA-F]{24}$/)) {
        return helpers.message('"artistId" must be a valid Mongo Object ID');
      }
      return value;
    }),
  }),
};

module.exports = {
  registerArtistProfile,
  getArtistProfile,
};