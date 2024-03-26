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
} = require("../controllers/brandMethods.js");

router.route("/").get(getListOfBrands).post(createBrandValidator, addBrand);
router
  .route("/:id")
  .get(getBrandValidator, getSpecificBrand)
  .put(updateBrandValidator, updateBrands)
  .patch(updateBrandValidator, updateBrands)
  .delete(deleteBrandValidator, deleteBrands);

module.exports = router;
