const express = require("express");
const router = express.Router({ mergeParams: true });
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
  .get(getSubSpecificCategoryValidator, getSpecificSubCategory)
  .put(updateSubCategoryValidator, updateSubCategories)
  .patch(updateSubCategoryValidator, updateSubCategories)
  .delete(deleteSubCategoryValidator, deleteSubCategories);
module.exports = router;
