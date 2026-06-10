const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { artistService } = require('../services');

const createProfile = catchAsync(async (req, res) => {
  const profile = await artistService.createArtistProfile(req.body, req.user.id);
  res.status(httpStatus.CREATED).send(profile);
});

const getProfile = catchAsync(async (req, res) => {
  const profile = await artistService.getProfileByArtistId(req.params.artistId);
  res.send(profile);
});

module.exports = {
  createProfile,
  getProfile,
};