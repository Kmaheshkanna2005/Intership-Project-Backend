const { Service } = require('../models');

/**
 * Create a new service package
 * @param {Object} serviceBody
 * @param {ObjectId} artistId
 * @returns {Promise<Service>}
 */

const createService = async (serviceBody, artistId) => {
  // We automatically inject the logged-in user's ID as the artist reference
  return Service.create({
    ...serviceBody,
    artist: artistId,
  });
};

/**
 * Query for services using filters and pagination options
 * @param {Object} filter - Mongo filter object (category, artist, etc.)
 * @param {Object} options - Pagination options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page
 * @param {number} [options.page] - Current page number
 * @returns {Promise<QueryResult>}
 */
const queryServices = async (filter, options) => {
  const services = await Service.paginate(filter, options);
  return services;
};

module.exports = {
  createService,
  queryServices,
};