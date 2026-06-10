const mongoose = require('mongoose');
const admin = require('firebase-admin'); 
const path = require('path');
const app = require('./app');
const config = require('./config/config');
const logger = require('./config/logger');

let server;
try {
  const serviceAccountPath = path.resolve(process.cwd(), 'serviceAccountKey.json');
  
  admin.initializeApp({
    credential: admin.credential.cert(require(serviceAccountPath)),
  });
  logger.info('Firebase Admin initialized successfully');
} catch (error) {
  logger.error(`Firebase initialization failed: ${error.message}`);
}

mongoose.connect(config.mongoose.url, config.mongoose.options).then(() => {
  logger.info('Connected to MongoDB');
  server = app.listen(config.port, () => {
    logger.info(`Listening to port ${config.port}`);
  });
});

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info('Server closed');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
  logger.info('SIGTERM received');
  if (server) {
    server.close();
  }
});