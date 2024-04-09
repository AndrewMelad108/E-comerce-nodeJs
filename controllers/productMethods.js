const product = require("../models/productSchema.js");
const ApiError = require("../utils/apiError.js");
factory = require("./handlersFactory.js");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
// @desc Get All Products
// @route GET   /api/v1/products
//@access         Public
const getListOfProducts = factory.getAll(product);
// @desc Get Specific Product
// @route GET   /api/v1/products/:id
//@access         Public
const getSpecificProduct = factory.getOne(product);
// @desc Create Product
// @route POST   /api/v1/products
//@access         Private
const addProduct = factory.addOne(product);
// @desc Update Products
// @route PUT    /api/v1/products/:id
//@access         Private
const updateProducts = factory.updateOne(product);
// @desc Delete      Product
// @route DELETE    /api/v1/products/:id
//@access         Private
const deleteProducts = factory.deleteOne(product);
module.exports = {
  getListOfProducts,
  addProduct,
  getSpecificProduct,
  updateProducts,
  deleteProducts,
};
