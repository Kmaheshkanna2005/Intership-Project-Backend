const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const bookingValidation = require('../../validations/booking.validation');
const bookingController = require('../../controllers/booking.controller');

const router = express.Router();

router
  .route('/')
  
  .post(auth(), validate(bookingValidation.createBooking), bookingController.createBooking)
  
  .get(auth(), validate(bookingValidation.getBookings), bookingController.getBookings);

router
  .route('/:bookingId')
 
  .get(auth(), validate(bookingValidation.getBooking), bookingController.getBooking);

router
  .route('/:bookingId/status')

  .patch(auth(), validate(bookingValidation.updateBookingStatus), bookingController.updateBookingStatus);

module.exports = router;