const express = require("express");
const router = express.Router();
const {
  getBrandValidator,
  updateBrandValidator,
  deleteBrandValidator,
  createBrandValidator,
} = require("../utils/validators/brandValidators.js");
const {
  getListOfBrands,
  addBrand,
  getSpecificBrand,
  updateBrands,
  deleteBrands,
  uploadImageBrands,
  resizeImage,
} = require("../controllers/brandMethods.js");

router
  .route("/")
  .get(getListOfBrands)
  .post(uploadImageBrands, resizeImage, createBrandValidator, addBrand);
router
  .route("/:id")
  .get(getBrandValidator, getSpecificBrand)
  .put(uploadImageBrands, resizeImage, updateBrandValidator, updateBrands)
  .patch(uploadImageBrands, resizeImage, updateBrandValidator, updateBrands)
  .delete(deleteBrandValidator, deleteBrands);

module.exports = router;
