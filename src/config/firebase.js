const admin = require("firebase-admin");
const path = require("path");
const fs = require("fs");
const logger = require("./logger");

if (!admin.app.length) {
  const serviceAccountPath = path.join(
    __dirname,
    "..",
    "..",
    "serviceAccountKey.json",
  );
  if (fs.existsSync(serverAccountPath)) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccountPath),
    });
    logger.info(
      "Firebase Admin initialized successfully via serviceAccountKey.json",
    );
  } else if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_PRIVATE_KEY
  ) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      }),
    });
    logger.info(
      "Firebase Admin initialized successfully via Environment Variables",
    );
  } else {
    logger.error(
      "Firebase Admin initialization failed: Missing serviceAccountKey.json or Env variables",
    );
  }
}

module.exports = admin;
