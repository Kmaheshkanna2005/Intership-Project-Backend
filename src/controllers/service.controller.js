    const httpStatus = require('http-status');
    const pick = require('../utils/pick');
    const catchAsync = require('../utils/catchAsync');
    const { serviceService } = require('../services');

    const createService = catchAsync(async (req, res) => {
    
    const service = await serviceService.createService(req.body, req.user.id);
    res.status(httpStatus.CREATED).send(service);
    });

    const getServices = catchAsync(async (req, res) => {
    
    const filter = pick(req.query, ['category', 'artist']);
    const options = pick(req.query, ['sortBy', 'limit', 'page']);
    
    const result = await serviceService.queryServices(filter, options);
    res.send(result);
    });

    module.exports = {
    createService,
    getServices,
    };