const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const artistValidation = require('../../validations/artist.validation');
const artistController = require('../../controllers/artist.controller');

const router = express.Router();

router
  .route('/profile')
  .post(auth('manageServices'), validate(artistValidation.registerArtistProfile), artistController.createProfile);

router
  .route('/profile/:artistId')
  .get(validate(artistValidation.getArtistProfile), artistController.getProfile);

module.exports = router;