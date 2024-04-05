const brand = require("../models/brandSchema.js");
const ApiError = require("../utils/apiError.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
const ApiFeature = require("../utils/apiFeatures.js");
// @desc Get All Brands
// @route GET   /api/v1/brand
//@access         Public
const getListOfBrands = asyncHandler(async (req, res, next) => {
  const brandsCount = await brand.countDocuments();
  const apiFeature = new ApiFeature(brand.find(), req.query)
    .filter()
    .pagination(brandsCount)
    .sort()
    .search()
    .limitFields();
  // Execute query
  const { monogoQuery, paginationObj } = apiFeature;
  let allBrands = await monogoQuery;
  res.status(200).json({
    success: true,
    result: allBrands.length,
    ...paginationObj,
    data: allBrands,
  });
});
// @desc Get Specific Brand
// @route GET   /api/v1/brand/:id
//@access         Public
const getSpecificBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let specificBrand = await brand.findById(id);
  if (!specificBrand) {
    return next(new ApiError("Brand not found", 404));
  }
  res.status(200).json({ success: true, data: specificBrand });
});
// @desc Create Brand
// @route POST   /api/v1/brand
//@access         Private
const addBrand = asyncHandler(async (req, res, next) => {
  const { name, image } = req.body;
  const newBrand = await brand.create({
    name: name,
    slug: slugify(name),
    image,
  });
  res.status(201).json({ success: true, data: newBrand });
});
// @desc Update Brands
// @route PUT    /api/v1/brand/:id
//@access         Private
const updateBrands = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name, image } = req.body;
  let updateBrand = await brand.findByIdAndUpdate(
    { _id: id }, // get data by id
    { name, slug: slugify(name), image }, //updateBrand
    {
      new: true, // return new Brand
    }
  );
  if (!updateBrand) {
    return next(new ApiError("Brand not found", 404));
  }
  res.status(200).json({ category: updateBrand });
});
// @desc Delete Brands
// @route DELETE    /api/v1/brand/:id
//@access         Private
const deleteBrands = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let deleteBrand = await brand.findByIdAndDelete(
    { _id: id },
    {},
    {
      new: false,
    }
  );
  if (!deleteBrand) {
    return next(new ApiError("Category not found", 404));
  }
  res.status(204).send();
});
module.exports = {
  getListOfBrands,
  addBrand,
  getSpecificBrand,
  updateBrands,
  deleteBrands,
};
