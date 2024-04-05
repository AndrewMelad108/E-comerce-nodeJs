const subCategory = require("../models/subCategorySchema.js");
const ApiError = require("../utils/apiError.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const ApiFeature = require("../utils/apiFeatures.js");
// @desc Get All Gategoires
// @route GET   /api/v1/subcategories/:category
//@access         Public
const getListOfSubCategories = asyncHandler(async (req, res, next) => {
  const { categoryId } = req.params;
  let objectFilter = {};
  if (categoryId) {
    objectFilter = { category: categoryId };
  }
  const subCategorysCount = await subCategory.countDocuments();
  const apiFeature = new ApiFeature(subCategory.find(), req.query)
    .filter()
    .pagination(subCategorysCount)
    .sort()
    .search()
    .limitFields();
  // Execute query
  const { monogoQuery, paginationObj } = apiFeature;
  let allSubCategories = await monogoQuery.find(objectFilter);
  res.status(200).json({
    success: true,
    result: allSubCategories.length,
    ...paginationObj,
    data: allSubCategories,
  });
});

// @desc Get Specific subGategoires
// @route GET   /api/v1/subcategories/:category/:id
//@access         Public
const getSpecificSubCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let specificSubCategory = await subCategory
    .findById({
      _id: id,
    })
    .populate({ path: "category", select: "name" });
  if (!specificSubCategory) {
    return next(new ApiError("subCategory not found", 404));
  }
  res.status(200).json({ success: true, data: specificSubCategory });
});
// @desc Create SubGategoires
// @route POST   /api/v1/Categories/:category
//@access         Private
const checkCategoryInBody = asyncHandler(async (req, res, next) => {
  if (!req.body.category) req.body.category = req.params.categoryId;
  next();
});
const addSubCategory = asyncHandler(async (req, res, next) => {
  const { name, category } = req.body;
  const newSubCategory = await subCategory.create({
    name,
    slug: slugify(name),
    category,
  });
  res.status(201).json({ success: true, data: newSubCategory });
});
// @desc Update Gategoires
// @route PUT    /api/v1/subcategories/:id
//@access         Private
const updateSubCategories = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name, category } = req.body;
  let updateSubCategory = await subCategory.findByIdAndUpdate(
    { _id: id }, // get data by id
    { name, slug: slugify(name), category }, //updateCategory
    {
      new: true, // return new Category
    }
  );
  if (!updateSubCategory) {
    return next(new ApiError("Category not found", 404));
  }
  res.status(200).json({ category: updateSubCategory });
});
// @desc Delete      SubGategoires
// @route DELETE    /api/v1/subcategories/:id
//@access           Private
const deleteSubCategories = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let deleteSubCategory = await subCategory.findByIdAndDelete(
    { _id: id },
    {},
    {
      new: false,
    }
  );
  if (!deleteSubCategory) {
    return next(new ApiError("Category not found", 404));
  }
  res.status(204).send();
});
module.exports = {
  addSubCategory,
  getListOfSubCategories,
  getSpecificSubCategory,
  updateSubCategories,
  deleteSubCategories,
  checkCategoryInBody,
};
