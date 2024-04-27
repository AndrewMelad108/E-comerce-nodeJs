const express = require("express");
const SubCategory = require("./subCategoryRoute");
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
  uploadImagecategories,
  resizeImage,
} = require("../controllers/categoryMethods.js");
const authServices = require("../controllers/authMethods.js");

//nested router
//add subCategries routes in  Gategory routes
//add { mergeParams: true }   express.Router({ mergeParams: true }); in subCategories routes
router.use("/:categoryId/subcategories", SubCategory);

router
  .route("/")
  .get(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    getListOfCategories
  )
  .post(
    authServices.protect,
    uploadImagecategories,
    resizeImage,
    createCategoryValidator,
    addCategory
  );
router
  .route("/:id")
  .get(getCategoryValidator, getSpecificCategory)
  .put(
    uploadImagecategories,
    resizeImage,
    updateCategoryValidator,
    updateCategories
  )
  .patch(
    uploadImagecategories,
    resizeImage,
    updateCategoryValidator,
    updateCategories
  )
  .delete(deleteCategoryValidator, deleteCategories);

module.exports = router;
