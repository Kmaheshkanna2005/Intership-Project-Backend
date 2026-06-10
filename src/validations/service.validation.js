const Joi = require('joi');
const { objectId } = require('./custom.validation');

const createService = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    description: Joi.string().required(),
    category: Joi.string().required().valid('makeup', 'hair', 'photography', 'henna', 'styling'),
    price: Joi.number().required().min(0),
    duration: Joi.number().required().min(1),
  }),
};

const getServices = {
  query: Joi.object().keys({
    category: Joi.string(),
    artist: Joi.string().custom(objectId),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

module.exports = {
  createService,
  getServices,
};