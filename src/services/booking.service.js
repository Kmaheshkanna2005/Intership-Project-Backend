const httpStatus = require('http-status');
const { Booking, ArtistProfile } = require('../models');
const ApiError = require('../utils/ApiError');

/**
 * Create a new booking
 * @param {Object} bookingBody
 * @param {string} clientId
 * @returns {Promise<Booking>}
 */
const createBooking = async (bookingBody, clientId) => {
  const bookingData = {
    ...bookingBody,
    client: clientId,
    status: 'pending',
    paymentStatus: 'pending',
  };
  return Booking.create(bookingData);
};

/**
 * Query bookings based on user role (Client views their history vs Artist views their dashboard)
 * @param {Object} filter
 * @param {Object} options
 * @returns {Promise<QueryResult>}
 */
const queryBookings = async (filter, options) => {
  // Populate related info so the frontend knows who the user or service is
  return Booking.find(filter)
    .populate('client', 'name email phoneNumber')
    .populate('artist', 'name email phoneNumber')
    .populate('services', 'name price description')
    .sort(options.sortBy ? { [options.sortBy]: 1 } : { appointmentDate: 1 });
};

/**
 * Get a booking by ID
 * @param {string} id
 * @returns {Promise<Booking>}
 */
const getBookingById = async (id) => {
  const booking = await Booking.findById(id)
    .populate('client', 'name email phoneNumber')
    .populate('artist', 'name email phoneNumber')
    .populate('services', 'name price description');
    
  if (!booking) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Booking not found');
  }
  return booking;
};

/**
 * Update a booking status and handle downstream metrics calculations
 * @param {string} bookingId
 * @param {string} newStatus
 * @param {string} userId
 * @returns {Promise<Booking>}
 */
const updateBookingStatus = async (bookingId, newStatus, userId) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Booking not found');
  }

  // Security guardrail: Ensure the user modifying this booking is either the client or the artist involved
  if (booking.artist.toString() !== userId && booking.client.toString() !== userId) {
    throw new ApiError(httpStatus.FORBIDDEN, 'You do not have permission to modify this booking');
  }

  const oldStatus = booking.status;
  booking.status = newStatus;

  // If the booking transitions to 'completed' for the first time, credit the artist's totalEarnings dashboard
  if (newStatus === 'completed' && oldStatus !== 'completed') {
    booking.paymentStatus = 'paid';
    
    await ArtistProfile.findOneAndUpdate(
      { artist: booking.artist },
      { $inc: { 'metrics.totalEarnings': booking.totalAmount } }
    );
  }

  await booking.save();
  return booking;
};

module.exports = {
  createBooking,
  queryBookings,
  getBookingById,
  updateBookingStatus,
};