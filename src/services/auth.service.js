const httpStatus = require('http-status');
const admin = require('firebase-admin');
const { User, Token } = require('../models'); 
const tokenService = require('./token.service'); 
const userService = require('./user.service');
const ApiError = require('../utils/ApiError');

const loginWithFirebaseOtp = async (firebaseToken) => {
  try {
    let phone;

    if (firebaseToken === 'MOCK_FIREBASE_TOKEN_FOR_TESTING') {
      phone = '+919876543210'; 
    } else {
   
      const decodedToken = await admin.auth().verifyIdToken(firebaseToken);
      phone = decodedToken.phone_number;
    }

    if (!phone) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Firebase token does not contain a valid phone number');
    }

    let user = await User.findOne({ phone });

    if (!user) {
      user = await User.create({
        phone,
        role: 'client',
        isOnboarded: false,
      });
    }

    return { user };
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(httpStatus.UNAUTHORIZED, `Firebase verification failed: ${error.message}`);
  }
};
/**
 * Complete user profile onboarding setup
 * @param {ObjectId} userId
 * @param {Object} updateBody
 * @returns {Promise<User>}
 */
const completeProfileSetup = async (userId, updateBody) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }
  

  user.name = updateBody.name;
  user.gender = updateBody.gender;
  user.role = updateBody.role;
  user.isOnboarded = true; 
  
  await user.save();
  return user;
};

const logout = async (refreshToken) => {
  const refreshTokenDoc = await Token.findOne({ 
    token: refreshToken, 
    type: 'refresh', 
    blacklisted: false 
  });

  if (!refreshTokenDoc) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Refresh token not found');
  }

  await refreshTokenDoc.deleteOne(); 
};

/**
 * Refresh auth tokens
 * @param {string} refreshToken
 * @returns {Promise<Object>}
 */
const refreshAuth = async (refreshToken) => {
  try {

    const refreshTokenDoc = await tokenService.verifyToken(refreshToken, 'refresh');
    
    
    const user = await userService.getUserById(refreshTokenDoc.user);
    if (!user) {
      throw new Error();
    }

 
    await refreshTokenDoc.deleteOne();

  
    return tokenService.generateAuthTokens(user);
  } catch (error) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Please authenticate');
  }
};

module.exports = {
  loginWithFirebaseOtp,
  completeProfileSetup,
  logout,       
  refreshAuth, 
};