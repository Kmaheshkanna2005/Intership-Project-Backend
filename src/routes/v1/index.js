const express = require('express');
const authRoute = require('./auth.route');
const userRoute = require('./user.route');
const docsRoute = require('./docs.route');
const serviceRoute = require('./service.route');
const config = require('../../config/config');
const artistRoute = require('./artist.route'); 
const bookingRoute = require('./booking.route');

const router = express.Router();

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoute,
  },
  {
    path: '/users',
    route: userRoute,
  },
  {
    path:'/services',
    route:serviceRoute,
  },
  {
    path: '/artists',    
    route: artistRoute,
  },
  {
    path: '/bookings',  
    route: bookingRoute,
  },
];

const devRoutes = [

  {
    path: '/docs',
    route: docsRoute,
  },
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});


if (config.env === 'development') {
  devRoutes.forEach((route) => {
    router.use(route.path, route.route);
  });
}

module.exports = router;
