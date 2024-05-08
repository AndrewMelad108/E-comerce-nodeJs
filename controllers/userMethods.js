const User = require("../models/userSchema");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const bcrypt = require("bcrypt");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
factory = require("./handlersFactory.js");
const {
  uploadSingleImage,
} = require("../middlewares/uploadImageMiddleware.js");
// upload single image
const uploadImageUsers = uploadSingleImage("profileImage");
// resize image
const resizeImage = asyncHandler(async (req, res, next) => {
  if (req.file) {
    const filename = `user-${uuidv4()}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat("jpeg")
      .jpeg({
        quality: 90,
      })
      .toFile(`uploads/users/${filename}`);
    req.body.profileImage = filename;
  }
  next();
});
// @desc Get All Users
// @route GET   /api/v1/users
//@access         Private
const getListOfUsers = factory.getAll(User);
// @desc Get Specific Users
// @route GET   /api/v1/users/:id
//@access         Private
const getSpecificUser = factory.getOne(User);
// @desc Create Users
// @route POST   /api/v1/users
//@access         Private
const addUsers = factory.addOne(User);
// @desc Update Users
// @route PUT    /api/v1/users/:id
//@access         Private
const updateUsers = factory.updateOne(User);
// @desc Delete Users
// @route DELETE    /api/v1/users/:id
//@access         Private
const deleteUsers = factory.deleteOne(User);
// @desc Change Users Password
// @route DELETE    /api/v1/users/change-password/:id
//@access         Private
const changeUserpassword = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { password } = req.body;
  const user = await User.findByIdAndUpdate(
    { _id: id },
    {
      password: await bcrypt.hash(password, 12),
      passwordChangedAt: Date.now(),
    },
    { new: true }
  );
  if (!user) {
    return next(new ApiError("User not found", 404));
  }
  res.status(200).json({
    success: true,
    data: user,
  });
});
// @desc Get Users Profile
// @route GET    /api/v1/users/profile
//@access         Private
const getUserProfile = asyncHandler(async (req, res, next) => {
  const user = await User.findOne(req.user.userId);
  res.status(200).json({
    success: true,
    data: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      profileImage: req.user.profileImage,
      phone: req.user.phone,
      role: req.user.role,
      createdAt: req.user.createdAt,
      updatedAt: req.user.updatedAt,
    },
  });
});
// @desc Update Users Profile
// @route PATCH    /api/v1/users/profile
//@access         Private
const updateUserProfile = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(
    { _id: req.user._id },
    { ...req.body },
    {
      new: true,
    }
  );
  console.log(req.body);
  res.status(200).json({
    success: true,
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      profileImage: user.profileImage,
      phone: user.phone,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
  });
});
module.exports = {
  getListOfUsers,
  addUsers,
  getSpecificUser,
  updateUsers,
  deleteUsers,
  uploadImageUsers,
  resizeImage,
  changeUserpassword,
  getUserProfile,
  updateUserProfile,
};
