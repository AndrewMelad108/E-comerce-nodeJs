const express = require("express");
const router = express.Router();
const {
  getUserValidator,
  updateUserValidator,
  deleteUserValidator,
  createUserValidator,
  changePasswordValidator,
} = require("../utils/validators/userValidators.js");
const {
  getListOfUsers,
  addUsers,
  getSpecificUser,
  updateUsers,
  deleteUsers,
  uploadImageUsers,
  resizeImage,
  changeUserpassword,
} = require("../controllers/userMethods.js");

router
  .route("/change-user-password/:id")
  .patch(changePasswordValidator, changeUserpassword);
router
  .route("/")
  .get(getListOfUsers)
  .post(uploadImageUsers, resizeImage, createUserValidator, addUsers);
router
  .route("/:id")
  .get(getUserValidator, getSpecificUser)
  .put(uploadImageUsers, resizeImage, updateUserValidator, updateUsers)
  .patch(uploadImageUsers, resizeImage, updateUserValidator, updateUsers)
  .delete(deleteUserValidator, deleteUsers);

module.exports = router;
