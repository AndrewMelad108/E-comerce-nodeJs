const express = require("express");
const router = express.Router({ mergeParams: true });
const authServices = require("../controllers/authMethods.js");
const {
  addSubCategory,
  getListOfSubCategories,
  getSpecificSubCategory,
  updateSubCategories,
  deleteSubCategories,
  checkCategoryInBody,
} = require("../controllers/subCategoryMethods.js");
const {
  createSubCategoryValidator,
  getSubSpecificCategoryValidator,
  updateSubCategoryValidator,
  deleteSubCategoryValidator,
} = require("../utils/validators/subCategoryValidtator.js");

router
  .route("/")
  .post(checkCategoryInBody, createSubCategoryValidator, addSubCategory)
  .get(getListOfSubCategories);

router
  .route("/:id")
  .get(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    getSubSpecificCategoryValidator,
    getSpecificSubCategory
  )
  .put(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    updateSubCategoryValidator,
    updateSubCategories
  )
  .patch(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    updateSubCategoryValidator,
    updateSubCategories
  )
  .delete(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    deleteSubCategoryValidator,
    deleteSubCategories
  );
module.exports = router;
