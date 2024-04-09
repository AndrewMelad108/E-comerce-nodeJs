const category = require("../models/categorySchema.js");
const ApiError = require("../utils/apiError.js");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
factory = require("./handlersFactory.js");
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
