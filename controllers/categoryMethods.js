const category = require("../models/categorySchema.js");
const ApiError = require("../utils/apiError.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
// @desc Get All Gategoires
// @route GET   /api/v1/Categories
//@access         Public
const getListOfCategories = asyncHandler(async (req, res, next) => {
  // pagination code
  const limit = req.query.limit * 1 || 5;
  const page = req.query.page * 1 || 1;
  const skip = (page - 1) * limit;
  let allCategories = await category.find().skip(skip).limit(limit);
  res.status(200).json({
    success: true,
    page,
    result: allCategories.length,
    data: allCategories,
  });
});
// @desc Get Specific Gategoires
// @route GET   /api/v1/Categories/:id
//@access         Public
const getSpecificCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let specificCategory = await category.findById(id);
  if (!specificCategory) {
    return next(new ApiError("Category not found", 404));
  }
  res.status(200).json({ success: true, data: specificCategory });
});
// @desc Create Gategoires
// @route POST   /api/v1/Categories
//@access         Private
const addCategory = asyncHandler(async (req, res, next) => {
  const { name } = req.body;
  const newCategory = await category.create({
    name: name,
    slug: slugify(name),
  });
  res.status(201).json({ success: true, data: newCategory });
});
// @desc Update Gategoires
// @route PUT    /api/v1/Categories/:id
//@access         Private
const updateCategories = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;
  let updateCategory = await category.findByIdAndUpdate(
    { _id: id }, // get data by id
    { name, slug: slugify(name) }, //updateCategory
    {
      new: true, // return new Category
    }
  );
  if (!updateCategory) {
    return next(new ApiError("Category not found", 404));
  }
  res.status(200).json({ category: updateCategory });
});
// @desc Delete Gategoires
// @route DELETE    /api/v1/Categories/:id
//@access         Private
const deleteCategories = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  let deleteCategory = await category.findByIdAndDelete(
    { _id: id },
    {},
    {
      new: false,
    }
  );
  if (!deleteCategory) {
    return next(new ApiError("Category not found", 404));
  }
  res.status(204).send();
});
module.exports = {
  getListOfCategories,
  addCategory,
  getSpecificCategory,
  updateCategories,
  deleteCategories,
};
