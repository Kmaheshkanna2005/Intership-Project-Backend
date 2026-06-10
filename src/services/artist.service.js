const httpStatus = require('http-status');
const { ArtistProfile } = require('../models');
const ApiError = require('../utils/ApiError');

/**
 * Create or Update an Artist Profile
 * @param {Object} profileBody
 * @param {string} artistId
 * @returns {Promise<ArtistProfile>}
 */
const createArtistProfile = async (profileBody, artistId) => {
  // Check if the artist already has a profile registered
  const existingProfile = await ArtistProfile.findOne({ artist: artistId });
  if (existingProfile) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Artist profile already exists for this account');
  }

  // Combine the form body with the authenticated artist's ID
  const fullProfileData = {
    ...profileBody,
    artist: artistId,
    status: 'pending', // Explicitly force the "under review" screen state from Figma
  };

  return ArtistProfile.create(fullProfileData);
};

/**
 * Find an artist profile by the artist user ID
 * @param {string} artistId
 * @returns {Promise<ArtistProfile>}
 */
const getProfileByArtistId = async (artistId) => {
  const profile = await ArtistProfile.findOne({ artist: artistId }).populate('artist', 'name email role');
  if (!profile) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Artist profile not found');
  }
  return profile;
};

module.exports = {
  createArtistProfile,
  getProfileByArtistId,
};