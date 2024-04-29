const category = require("../models/categorySchema.js");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
factory = require("./handlersFactory.js");
const {
  uploadSingleImage,
} = require("../middlewares/uploadImageMiddleware.js");

const uploadImagecategories = uploadSingleImage("image");
// resize image
const resizeImage = asyncHandler(async (req, res, next) => {
  if (req.file) {
    const filename = `category-${uuidv4()}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat("jpeg")
      .jpeg({
        quality: 90,
      })
      .toFile(`uploads/categories/${filename}`);
    req.body.image = filename;
  }
  next();
});
// @desc Get All Gategoires
// @route GET   /api/v1/Categories
//@access         Public
const getListOfCategories = factory.getAll(category);
// @desc Get Specific Gategoires
// @route GET   /api/v1/Categories/:id
//@access         Public
const getSpecificCategory = factory.getOne(category);
// @desc Create Gategoires
// @route POST   /api/v1/Categories
//@access         Private
const addCategory = factory.addOne(category);
// @desc Update Gategoires
// @route PUT    /api/v1/Categories/:id
//@access         Private
const updateCategories = factory.updateOne(category);
// @desc Delete Gategoires
// @route DELETE    /api/v1/Categories/:id
//@access         Private
const deleteCategories = factory.deleteOne(category);
module.exports = {
  getListOfCategories,
  addCategory,
  getSpecificCategory,
  updateCategories,
  deleteCategories,
  uploadImagecategories,
  resizeImage,
};
