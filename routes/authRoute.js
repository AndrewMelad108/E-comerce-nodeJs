const express = require("express");
const router = express.Router();
const {
  signupValidator,
  loginValidator,
  forgetPasswordValidator,
  verifyResetPasswordValidator,
  resetPasswordValidator,
} = require("../utils/validators/authValidators.js");
const {
  signup,
  login,
  forgotPassword,
  verifyResetPassword,
  resetPassword,
} = require("../controllers/authMethods.js");

router.route("/signup").post(signupValidator, signup);
router.route("/login").post(loginValidator, login);
router.route("/forget-password").post(forgetPasswordValidator, forgotPassword);
router
  .route("/verify-reset-code")
  .post(verifyResetPasswordValidator, verifyResetPassword);
router.route("/reset-password").put(resetPasswordValidator, resetPassword);
router.route("/reset-password").patch(resetPasswordValidator, resetPassword);
module.exports = router;
