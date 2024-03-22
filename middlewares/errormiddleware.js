const globalError = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "error";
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
