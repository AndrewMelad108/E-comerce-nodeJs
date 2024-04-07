const category = require("../models/categorySchema.js");
const ApiError = require("../utils/apiError.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
const ApiFeature = require("../utils/apiFeatures.js");
const multer = require("multer");
const sharp = require("sharp");
const { v4: uuidv4 } = require("uuid");
//1) disk Storage
// const multerStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/categories");
//   },
//   filename: function (req, file, cb) {
//     const ext = file.mimetype.split("/")[1];
//     const filename = `category-${uuidv4()}-${Date.now()}.${ext}`;
//     cb(null, filename);
//   },
// });

//2) memory Storage
const multerStorage = multer.memoryStorage();
// check file is image or not
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new ApiError("Only images allowed ", 400), false);
  }
};
const upload = multer({ storage: multerStorage, fileFilter: fileFilter });
// middleware upload categories images

const uploadImagecategories = upload.single("image");
const resizeImage = asyncHandler(async (req, res, next) => {
  const filename = `category-${uuidv4()}-${Date.now()}.jpeg`;
  await sharp(req.file.buffer)
    .resize(400, 400)
    .toFormat("jpeg")
    .jpeg({
      quality: 90,
    })
    .toFile(`uploads/categories/${filename}`);
  req.body.image = `${process.env.DEPLOYMENT_URL}/categories/${filename}`;
  next();
});
// @desc Get All Gategoires
// @route GET   /api/v1/Categories
//@access         Public
const getListOfCategories = asyncHandler(async (req, res, next) => {
  const categorysCount = await category.countDocuments();
  const apiFeature = new ApiFeature(category.find(), req.query)
    .filter()
    .pagination(categorysCount)
    .sort()
    .search()
    .limitFields();
  // Execute query
  const { monogoQuery, paginationObj } = apiFeature;
  let allCategories = await monogoQuery;
  res.status(200).json({
    success: true,
    result: allCategories.length,
    ...paginationObj,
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
  const { name, image } = req.body;
  const newCategory = await category.create({
    name: name,
    slug: slugify(name),
    image,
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
  uploadImagecategories,
  resizeImage,
};
