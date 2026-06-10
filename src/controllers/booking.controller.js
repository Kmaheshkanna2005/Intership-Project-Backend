const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { bookingService } = require('../services');

const createBooking = catchAsync(async (req, res) => {

  const booking = await bookingService.createBooking(req.body, req.user.id);
  res.status(httpStatus.CREATED).send(booking);
});

const getBookings = catchAsync(async (req, res) => {

  const filter = {};
  if (req.user.role === 'artist') {
    filter.artist = req.user.id;
  } else if (req.user.role === 'client') {
    filter.client = req.user.id;
  }


  if (req.query.status) {
    filter.status = req.query.status;
  }

  const options = {
    sortBy: req.query.sortBy,
  };

  const result = await bookingService.queryBookings(filter, options);
  res.send(result);
});

const getBooking = catchAsync(async (req, res) => {
  const booking = await bookingService.getBookingById(req.params.bookingId);
  res.send(booking);
});

const updateBookingStatus = catchAsync(async (req, res) => {

  const booking = await bookingService.updateBookingStatus(
    req.params.bookingId,
    req.body.status,
    req.user.id
  );
  res.send(booking);
});

module.exports = {
  createBooking,
  getBookings,
  getBooking,
  updateBookingStatus,
};