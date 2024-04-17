const express = require("express");
const router = express.Router();
const {
  signupValidator,
  loginValidator,
} = require("../utils/validators/authValidators.js");
const { signup, login } = require("../controllers/authMethods.js");

router.route("/signup").post(signupValidator, signup);
router.route("/login").post(loginValidator, login);

module.exports = router;
