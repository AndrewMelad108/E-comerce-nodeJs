const product = require("../models/productSchema.js");
const ApiError = require("../utils/apiError.js");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
factory = require("./handlersFactory.js");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
const { uploadImages } = require("../middlewares/uploadImageMiddleware.js");
const uploadProductImage = uploadImages();
// resize image
const resizeImages = asyncHandler(async (req, res, next) => {
  if (req.files.imageCover) {
    const coverFilename = `product-${uuidv4()}-${Date.now()}-cover.jpeg`;
    await sharp(req.files.imageCover[0].buffer)
      .resize(2000, 1333)
      .toFormat("jpeg")
      .jpeg({
        quality: 90,
      })
      .toFile(`uploads/products/${coverFilename}`);
    req.body.imageCover = coverFilename;
  }

  if (req.files.images && req.files.images.length > 0) {
    req.body.images = [];
    await Promise.all(
      req.files.images.map(async (image, index) => {
        const filename = `product-${uuidv4()}-${Date.now()}-${index + 1}.jpeg`;
        await sharp(image.buffer)
          .resize(600, 600)
          .toFormat("jpeg")
          .jpeg({
            quality: 90,
          })
          .toFile(`uploads/products/${filename}`);
        req.body.images.push(filename);
      })
    );
  }

  next();
});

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
  uploadProductImage,
  resizeImages,
};
