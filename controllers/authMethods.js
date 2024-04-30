const crypto = require("crypto");
const bcrypt = require("bcrypt");
const asyncHandler = require("express-async-handler");

const User = require("../models/userSchema");
const jwt = require("jsonwebtoken");
const ApiError = require("../utils/apiError.js");
const { sendEmail } = require("../utils/sendEmail.js");
// @desc         Signup
// @route GET   /api/v1/auth/signup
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
// @desc         Login
// @route GET   /api/v1/auth/login
//@access         Public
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
const protect = asyncHandler(async (req, res, next) => {
  let token;
  // 1) check token is exist or not
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }
  if (!token) {
    return next(new ApiError("Invalid token", 401));
  }
  // 2) check token is valid or not (change token payload , token expired)
  const decoded = jwt.verify(token, process.env.SECRET_KEY_JWT);
  // 2) check user is exist or not
  const currentUser = await User.findById(decoded.userId);
  if (!currentUser) {
    return next(new ApiError("User not found", 401));
  }
  // 4) check user is change password after created token
  if (currentUser.passwordChangedAt) {
    const changepassTime = parseInt(currentUser.passwordChangedAt / 1000, 10);
    console.log(changepassTime, decoded.iat);
    if (changepassTime > decoded.iat) {
      return next(
        new ApiError(
          "User recently change his password ,please login again",
          401
        )
      );
    }
  }
  req.user = currentUser;
  next();
});
const allowedTo = (...roles) => {
  return asyncHandler(async (req, res, next) => {
    if (roles.includes(req.user.role)) {
      return next();
    } else {
      return next(
        new ApiError("You are not allowed to access this route", 403)
      );
    }
  });
};
const forgotPassword = asyncHandler(async (req, res, next) => {
  //1)get user information by email
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return next(new ApiError("User not found", 404));
  }
  //2) generate remdom 6 digits and hash code
  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  const hashResetCode = crypto
    .createHash("sha256")
    .update(resetCode)
    .digest("hex");
  user.passwordResetCode = hashResetCode;
  // add expiration time code
  user.passwordResetExpires = Date.now() + 6000000;
  user.passwordResetVerified = false;
  let userUpdated = await User.findByIdAndUpdate(
    { _id: user._id },
    { ...user },
    {
      new: true,
    }
  );
  //3) send code to  email of user
  await sendEmail({
    email: req.body.email,
    subject: "Reset Password",
    message: `Your password reset code is ${resetCode}`,
    // Optionally, customize HTML content for better presentation
    html: `<div class='container' style='text-align: center'>
    <h1 >AM-Store</h1>
    <img src="https://static.vecteezy.com/system/resources/previews/007/536/069/non_2x/password-reset-icon-for-apps-vector.jpg" alt="Reset Password" style="display: block; margin: 0 auto; max-width: 100%; height:150px" />
    <br/><br/>
    <p>Your password reset code</p>
    <strong>${resetCode}</strong>
    <p>To reset your password, please click the following button:</p>
    <a href="https://example.com/reset-password" style="display: inline-block; background-color: #007bff; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin:auto">Reset Password</a>
  </div>`,
  });
  res.status(200).json({
    success: true,
    message: "Email sent successfully",
  });
});
module.exports = { signup, login, protect, allowedTo, forgotPassword };
