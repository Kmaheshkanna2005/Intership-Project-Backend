const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { authService, tokenService } = require('../services');

const otpLogin = catchAsync(async(req,res)=>{
  const {firebaseToken} = req.body;
  const { user } = await authService.loginWithFirebaseOtp(firebaseToken);

  const tokens = await tokenService.generateAuthTokens(user);

  res.status(httpStatus.OK).send(
    {
      user,
      tokens,
      requireProfileSetup : !user.isOnboarded,
    });
});

const profileSetup = catchAsync(async (req, res) => {
  
  const user = await authService.completeProfileSetup(req.user.id, req.body);

  const tokens = await tokenService.generateAuthTokens(user);


  res.status(httpStatus.OK).send({
    user,
    tokens, 
  });
});

const logout = catchAsync(async(req,res)=>
{
  await authService.logout(req.body.refreshToken);
  res.status(httpStatus.NO_CONTENT).send();
});

const refreshAuthTokens = catchAsync(async(req,res)=>
{
  const tokens = await authService.refreshAuth(req.body.refreshToken);
  res.status(httpStatus.OK).send({...tokens});
});

module.exports = {
  otpLogin,
  profileSetup,
  logout,
  refreshAuthTokens,
};