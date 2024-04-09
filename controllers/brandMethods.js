const brand = require("../models/brandSchema.js");
const ApiError = require("../utils/apiError.js");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
factory = require("./handlersFactory.js");
// @desc Get All Brands
// @route GET   /api/v1/brand
//@access         Public
const getListOfBrands = factory.getAll(brand);
// @desc Get Specific Brand
// @route GET   /api/v1/brand/:id
//@access         Public
const getSpecificBrand = factory.getOne(brand);
// @desc Create Brand
// @route POST   /api/v1/brand
//@access         Private
const addBrand = factory.addOne(brand);
// @desc Update Brands
// @route PUT    /api/v1/brand/:id
//@access         Private
const updateBrands = factory.updateOne(brand);
// @desc Delete Brands
// @route DELETE    /api/v1/brand/:id
//@access         Private
const deleteBrands = factory.deleteOne(brand);
module.exports = {
  getListOfBrands,
  addBrand,
  getSpecificBrand,
  updateBrands,
  deleteBrands,
};
