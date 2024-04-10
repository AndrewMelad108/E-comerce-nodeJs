const express = require("express");
const router = express.Router();
// const {
//   getBrandValidator,
//   updateBrandValidator,
//   deleteBrandValidator,
//   createBrandValidator,
// } = require("../utils/validators/brandValidators.js");
const {
  getListOfUsers,
  addUsers,
  getSpecificUser,
  updateUsers,
  deleteUsers,
  uploadImageUsers,
  resizeImage,
} = require("../controllers/userMethods.js");

router
  .route("/")
  .get(getListOfUsers)
  .post(uploadImageUsers, resizeImage, addUsers);
router
  .route("/:id")
  .get(getSpecificUser)
  .put(uploadImageUsers, resizeImage, updateUsers)
  .patch(uploadImageUsers, resizeImage, updateUsers)
  .delete(deleteUsers);

module.exports = router;
