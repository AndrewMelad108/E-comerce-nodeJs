const ApiError = require("../utils/apiError");
const handleErrorJWTSignature = () => {
  return new ApiError("invalid token , please login again", 401);
};
const handleErrorJWTExpired = () => {
  return new ApiError("jwt expired,please login again", 401);
};
const globalError = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "error";
  if (error.message === "invalid signature") error = handleErrorJWTSignature(); // handle JWt signature error message
  if (error.message === "jwt expired") error = handleErrorJWTExpired(); // handle JWt signature error message
  if (process.env.NODE_ENV === "production") {
    sendErrorForProd(res, error);
  } else {
    sendErrorForDev(res, error);
  }
};
//format error mode Develemnement
const sendErrorForDev = (res, error) => {
  return res.status(400).json({
    success: false,
    error: error,
    message: error.message,
    stack: error.stack,
  });
};
//format error mode Production
const sendErrorForProd = (res, error) => {
  return res.status(400).json({
    success: false,
    message: error.message,
    statusCode: error.statusCode,
  });
};
module.exports = globalError;
