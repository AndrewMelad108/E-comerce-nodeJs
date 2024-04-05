const product = require("../models/productSchema.js");
const ApiError = require("../utils/apiError.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
const ApiFeature = require("../utils/apiFeatures.js");
// @desc Get All Products
// @route GET   /api/v1/products
//@access         Public
const getListOfProducts = asyncHandler(async (req, res, next) => {
  const productsCount = await product.countDocuments();
  const apiFeature = new ApiFeature(product.find(), req.query)
    .filter()
    .pagination(productsCount)
    .sort()
    .search("products")
    .limitFields();
  // Execute query
  const { monogoQuery, paginationObj } = apiFeature;
  let allProducts = await monogoQuery;
  res.status(200).json({
    success: true,
    result: allProducts.length,
    ...paginationObj,
    data: allProducts,
  });
});
// @desc Get Specific Product
// @route GET   /api/v1/products/:id
//@access         Public
const getSpecificProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let specificProduct = await product.findById(id).populate("category");
  if (!specificProduct) {
    return next(new ApiError("Product not found", 404));
  }
  res.status(200).json({ success: true, data: specificProduct });
});
// @desc Create Product
// @route POST   /api/v1/products
//@access         Private
const addProduct = asyncHandler(async (req, res, next) => {
  const {
    title,
    images,
    description,
    price,
    priceAfterDiscount,
    quantity,
    sold,
    colors,
    imageCover,
    category,
    subcategory,
    brand,
    rating,
    ratingsQuantity,
  } = req.body;
  const newProduct = await product.create({
    title,
    slug: slugify(title),
    description,
    price,
    priceAfterDiscount,
    quantity,
    sold,
    images,
    colors,
    imageCover,
    category,
    subcategory,
    brand,
    rating,
    ratingsQuantity,
  });
  res.status(201).json({ success: true, data: newProduct });
});
// @desc Update Products
// @route PUT    /api/v1/products/:id
//@access         Private
const updateProducts = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  req.body.slug = req.body.title;
  let updateProduct = await product.findByIdAndUpdate(
    { _id: id }, // get data by id
    req.body,
    {
      new: true, // return new Product
    }
  );
  if (!updateProduct) {
    return next(new ApiError("Product not found", 404));
  }
  res.status(200).json({ data: updateProduct });
});
// @desc Delete      Product
// @route DELETE    /api/v1/products/:id
//@access         Private
const deleteProducts = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let deleteProduct = await product.findByIdAndDelete(
    { _id: id },
    {},
    {
      new: false,
    }
  );
  if (!deleteProduct) {
    return next(new ApiError("Product not found", 404));
  }
  res.status(204).send();
});
module.exports = {
  getListOfProducts,
  addProduct,
  getSpecificProduct,
  updateProducts,
  deleteProducts,
};
