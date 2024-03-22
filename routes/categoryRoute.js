const express = require("express");
const router = express.Router();
const {
  getCategoryValidator,
  updateCategoryValidator,
  deleteCategoryValidator,
  createCategoryValidator,
} = require("../utils/validators/categoryValidtator");
const {
  getListOfCategories,
  addCategory,
  getSpecificCategory,
  updateCategories,
  deleteCategories,
} = require("../controllers/categoryMethods.js");

router
  .route("/")
  .get(getListOfCategories)
  .post(createCategoryValidator, addCategory);
router
  .route("/:id")
  .get(getCategoryValidator, getSpecificCategory)
  .put(updateCategoryValidator, updateCategories)
  .delete(deleteCategoryValidator, deleteCategories);

module.exports = router;
