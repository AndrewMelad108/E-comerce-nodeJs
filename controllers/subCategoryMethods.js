const subCategory = require("../models/subCategorySchema.js");
const ApiError = require("../utils/apiError.js");
factory = require("./handlersFactory.js");
const asyncHandler = require("express-async-handler");
// @desc Get All Gategoires
// @route GET   /api/v1/subcategories/:category
//@access         Public
const getListOfSubCategories = factory.getAll(subCategory);
// @desc Get Specific subGategoires
// @route GET   /api/v1/subcategories/:category/:id
//@access         Public
const getSpecificSubCategory = factory.getOne(subCategory);
// @desc Create SubGategoires
// @route POST   /api/v1/Categories/:category
//@access         Private
const checkCategoryInBody = asyncHandler(async (req, res, next) => {
  if (!req.body.category) req.body.category = req.params.categoryId;
  next();
});
const addSubCategory = factory.addOne(subCategory);
// @desc Update Gategoires
// @route PUT    /api/v1/subcategories/:id
//@access         Private
const updateSubCategories = factory.updateOne(subCategory);
// @desc Delete      SubGategoires
// @route DELETE    /api/v1/subcategories/:id
//@access           Private
const deleteSubCategories = factory.deleteOne(subCategory);
module.exports = {
  addSubCategory,
  getListOfSubCategories,
  getSpecificSubCategory,
  updateSubCategories,
  deleteSubCategories,
  checkCategoryInBody,
};
