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
const authServices = require("../controllers/authMethods.js");
router
  .route("/")
  .get(getListOfBrands)
  .post(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImageBrands,
    resizeImage,
    createBrandValidator,
    addBrand
  );
router
  .route("/:id")
  .get(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    getBrandValidator,
    getSpecificBrand
  )
  .put(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImageBrands,
    resizeImage,
    updateBrandValidator,
    updateBrands
  )
  .patch(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImageBrands,
    resizeImage,
    updateBrandValidator,
    updateBrands
  )
  .delete(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    deleteBrandValidator,
    deleteBrands
  );

module.exports = router;
