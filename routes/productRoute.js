const express = require("express");
const router = express.Router();
const {
  getProductValidator,
  updateProductValidator,
  deleteProductValidator,
  createProductValidator,
} = require("../utils/validators/productValidators.js");
const {
  getListOfProducts,
  addProduct,
  getSpecificProduct,
  updateProducts,
  deleteProducts,
  uploadProductImage,
  resizeImages,
} = require("../controllers/productMethods.js");
const authServices = require("../controllers/authMethods.js");
router
  .route("/")
  .get(getListOfProducts)
  .post(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadProductImage,
    resizeImages,
    createProductValidator,
    addProduct
  );
router
  .route("/:id")
  .get(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    getProductValidator,
    getSpecificProduct
  )
  .put(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadProductImage,
    resizeImages,
    updateProductValidator,
    updateProducts
  )
  .patch(
    authServices.protect,
    authServices.allowedTo("admin", "manager"),
    uploadProductImage,
    resizeImages,
    updateProductValidator,
    updateProducts
  )
  .delete(deleteProductValidator, deleteProducts);

module.exports = router;
