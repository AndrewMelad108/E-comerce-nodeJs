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

router
  .route("/")
  .get(getListOfProducts)
  .post(uploadProductImage, resizeImages, createProductValidator, addProduct);
router
  .route("/:id")
  .get(getProductValidator, getSpecificProduct)
  .put(uploadProductImage, resizeImages, updateProductValidator, updateProducts)
  .patch(
    uploadProductImage,
    resizeImages,
    updateProductValidator,
    updateProducts
  )
  .delete(deleteProductValidator, deleteProducts);

module.exports = router;
