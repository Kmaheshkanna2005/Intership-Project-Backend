const Joi = require('joi');

const objectId = (value, helpers) => {
  if (!value.match(/^[0-9a-fA-F]{24}$/)) {
    return helpers.message('"{{#label}}" must be a valid Mongo Object ID');
  }
  return value;
};

const createBooking = {
  body: Joi.object().keys({
    artist: Joi.string().required().custom(objectId),
    services: Joi.array().items(Joi.string().custom(objectId)).min(1).required(),
    appointmentDate: Joi.date().greater('now').required(), 
    totalAmount: Joi.number().required().positive(),
    location: Joi.object().keys({
      address: Joi.string().required(),
      city: Joi.string().required(),
    }).required(),
  }),
};

const getBookings = {
  query: Joi.object().keys({
    status: Joi.string().valid('pending', 'accepted', 'rejected', 'ongoing', 'completed', 'cancelled'),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const getBooking = {
  params: Joi.object().keys({
    bookingId: Joi.string().required().custom(objectId),
  }),
};

const updateBookingStatus = {
  params: Joi.object().keys({
    bookingId: Joi.string().required().custom(objectId),
  }),
  body: Joi.object().keys({
    status: Joi.string().required().valid('accepted', 'rejected', 'ongoing', 'completed', 'cancelled'),
  }),
};

module.exports = {
  createBooking,
  getBookings,
  getBooking,
  updateBookingStatus,
};