const brand = require("../models/brandSchema.js");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
factory = require("./handlersFactory.js");
const {
  uploadSingleImage,
} = require("../middlewares/uploadImageMiddleware.js");
// upload single image
const uploadImageBrands = uploadSingleImage("image");
// resize image
const resizeImage = asyncHandler(async (req, res, next) => {
  if (req.file) {
    const filename = `brand-${uuidv4()}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat("jpeg")
      .jpeg({
        quality: 90,
      })
      .toFile(`uploads/brands/${filename}`);
    req.body.image = filename;
  }
  next();
});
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
  uploadImageBrands,
  resizeImage,
};
