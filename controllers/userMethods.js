const User = require("../models/userSchema");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
factory = require("./handlersFactory.js");
const {
  uploadSingleImage,
} = require("../middlewares/uploadImageMiddleware.js");
// upload single image
const uploadImageUsers = uploadSingleImage("profileImage");
// resize image
const resizeImage = asyncHandler(async (req, res, next) => {
  const filename = `user-${uuidv4()}-${Date.now()}.jpeg`;
  await sharp(req.file.buffer)
    .resize(600, 600)
    .toFormat("jpeg")
    .jpeg({
      quality: 90,
    })
    .toFile(`uploads/users/${filename}`);
  req.body.image = filename;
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
module.exports = {
  getListOfUsers,
  addUsers,
  getSpecificUser,
  updateUsers,
  deleteUsers,
  uploadImageUsers,
  resizeImage,
};
