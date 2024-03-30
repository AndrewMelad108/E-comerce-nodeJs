const product = require("../models/productSchema.js");
const ApiError = require("../utils/apiError.js");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler"); // hnadler error with async await function
// @desc Get All Products
// @route GET   /api/v1/products
//@access         Public
const getListOfProducts = asyncHandler(async (req, res, next) => {
  //1) pagination code
  const limit = req.query.limit * 1 || 5;
  const page = req.query.page * 1 || 1;
  const skip = (page - 1) * limit;

  //2) filter code
  const excludeFilters = ["page", "limit", "fields", "sort", "word"];
  const filterQuery = { ...req.query };
  //filter excludeFilters array from req.query
  excludeFilters.forEach((item) => {
    delete filterQuery[item];
  });
  let filterQueryAsString = JSON.stringify(filterQuery);
  filterQueryAsString = filterQueryAsString.replace(
    /\b(gte|lte|gt|lt)\b/g,
    (match) => `$${match}`
  );
  // monogo Query
  let monogoQuery = product
    .find(JSON.parse(filterQueryAsString))
    .skip(skip)
    .limit(limit)
    .populate("category");
  //3) sort code
  if (req.query.sort) {
    //sort=price  ====  Arranged from small to large
    //sort=-price  ====  Arranged from large to small
    const sortQuery = req.query.sort.split(",").join(" "); // sort more than field
    monogoQuery = monogoQuery.sort(sortQuery);
  } else {
    monogoQuery = monogoQuery.sort("-createdAt");
  }
  //4) select fields code
  if (req.query.fields) {
    const fieldsQuery = req.query.fields.split(",").join(" "); // sort more than field
    monogoQuery = monogoQuery.select(fieldsQuery);
  } else {
    monogoQuery = monogoQuery.sort({
      createdAt: -1,
    });
  }
  //5) search words code
  if (req.query.word) {
    const query = {};
    console.log(typeof req.query.word);
    query.$or = [
      { title: { $regex: req.query.word, $options: "i" } },
      { description: { $regex: req.query.word, $options: "i" } },
    ];
    console.log(query.$or[0]);
    monogoQuery = monogoQuery.find(query);
  }

  // Execute query
  let allProducts = await monogoQuery;

  res.status(200).json({
    success: true,
    page,
    result: allProducts.length,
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
