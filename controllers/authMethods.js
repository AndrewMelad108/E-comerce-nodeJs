const User = require("../models/userSchema");
const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const ApiError = require("../utils/apiError.js");
const bcrypt = require("bcrypt");
// @desc POST User
// @route GET   /api/v1/auth/sign
//@access         Public
//process.env.SECRET_KEY_JWT max length is 32 characters

const signup = asyncHandler(async (req, res, next) => {
  //1) create a new user
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    phone: req.body.phone,
  });

  if (user) {
    // 2) generate token
    const token = jwt.sign(
      {
        userId: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
      process.env.SECRET_KEY_JWT,
      {
        expiresIn: process.env.EXPIRESIN_JWT,
      }
    );
    res.status(201).json({
      success: true,
      data: user,
      token: token,
    });
  }
});
const login = asyncHandler(async (req, res, next) => {
  //1) check email address and password in the body
  //2) check email is exist and check password is correct
  //3) generate token of user
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return next(new ApiError("Invalid credentials", 401));
  }
  const isMatch = await bcrypt.compare(req.body.password, user.password);
  if (!isMatch) {
    return next(new ApiError("Invalid credentials", 401));
  }
  const token = jwt.sign(
    {
      userId: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
    process.env.SECRET_KEY_JWT,
    {
      expiresIn: process.env.EXPIRESIN_JWT,
    }
  );
  res.status(201).json({
    success: true,
    data: {
      userId: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
    token: token,
  });
});
module.exports = { signup, login };
