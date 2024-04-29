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
  .get(getListOfCategories)
  .post(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImagecategories,
    resizeImage,
    createCategoryValidator,
    addCategory
  );
router
  .route("/:id")
  .get(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    getCategoryValidator,
    getSpecificCategory
  )
  .put(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImagecategories,
    resizeImage,
    updateCategoryValidator,
    updateCategories
  )
  .patch(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadImagecategories,
    resizeImage,
    updateCategoryValidator,
    updateCategories
  )
  .delete(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    deleteCategoryValidator,
    deleteCategories
  );

module.exports = router;
