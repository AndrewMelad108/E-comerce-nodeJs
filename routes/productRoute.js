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
} = require("../controllers/productMethods.js");

router
  .route("/")
  .get(getListOfProducts)
  .post(createProductValidator, addProduct);
router
  .route("/:id")
  .get(getProductValidator, getSpecificProduct)
  .put(updateProductValidator, updateProducts)
  .patch(updateProductValidator, updateProducts)
  .delete(deleteProductValidator, deleteProducts);

module.exports = router;
