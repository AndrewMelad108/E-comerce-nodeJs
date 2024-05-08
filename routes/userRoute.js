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
  getUserProfile,
  updateUserProfile,
} = require("../controllers/userMethods.js");
const authServices = require("../controllers/authMethods.js");
router
  .route("/change-user-password/:id")
  .patch(changePasswordValidator, changeUserpassword);
router
  .route("/")
  .get(getListOfUsers)
  .post(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImageUsers,
    resizeImage,
    createUserValidator,
    addUsers
  );
router
  .route("/profile")
  .get(authServices.protect, authServices.allowedTo("user"), getUserProfile)
  .patch(
    authServices.protect,
    authServices.allowedTo("user"),
    updateUserProfile
  );
router
  .route("/:id")
  .get(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    getUserValidator,
    getSpecificUser
  )
  .put(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImageUsers,
    resizeImage,
    updateUserValidator,
    updateUsers
  )
  .patch(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImageUsers,
    resizeImage,
    updateUserValidator,
    updateUsers
  )
  .delete(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    deleteUserValidator,
    deleteUsers
  );

module.exports = router;
