const express = require("express");
const router = express.Router();
const {
  signupValidator,
  loginValidator,
  forgetPasswordValidator,
} = require("../utils/validators/authValidators.js");
const {
  signup,
  login,
  forgotPassword,
} = require("../controllers/authMethods.js");

router.route("/signup").post(signupValidator, signup);
router.route("/login").post(loginValidator, login);
router.route("/forget-password").post(forgetPasswordValidator, forgotPassword);

module.exports = router;
