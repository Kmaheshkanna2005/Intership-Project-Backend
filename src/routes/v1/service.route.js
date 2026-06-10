const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const serviceValidation = require('../../validations/service.validation');
const serviceController = require('../../controllers/service.controller');

const router = express.Router();

router
  .route('/')
  .post(auth(), validate(serviceValidation.createService), serviceController.createService)
  .get(validate(serviceValidation.getServices), serviceController.getServices); 

module.exports = router;