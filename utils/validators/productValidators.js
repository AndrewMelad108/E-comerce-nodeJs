const { check } = require("express-validator"); // check ==> check in body or param or query
const validatorMiddleware = require("../../middlewares/validtorMiddleware");
const Category = require("../../models/categorySchema.js");
const subCategory = require("../../models/subCategorySchema.js");
const slugify = require("slugify");
exports.getProductValidator = [
  check("id").isMongoId().withMessage("Invalid Product id"),
  validatorMiddleware,
];
exports.updateProductValidator = [
  check("id")
    .notEmpty()
    .withMessage("Product id is requried")
    .isMongoId()
    .withMessage("Invalid Product id"),
  check("title")
    .optional()
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  validatorMiddleware,
];
exports.deleteProductValidator = [
  check("id").isMongoId().withMessage("Invalid Product id"),
  validatorMiddleware,
];
exports.createProductValidator = [
  check("title")
    .notEmpty()
    .withMessage("Title required")
    .isLength({ min: 3 })
    .withMessage("Too short  Product title ")
    .isLength({ max: 32 })
    .withMessage("Too long  Product title")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  check("description")
    .notEmpty()
    .withMessage("Description is  requried")
    .isLength({ min: 20 })
    .withMessage("Too short  Product description "),
  check("price")
    .notEmpty()
    .withMessage("price is  requried")
    .isNumeric()
    .toFloat()
    .withMessage("price must be a number")
    .isLength({ min: 1 })
    .withMessage("price must be greater than 1")
    .isLength({ max: 200000000000000000000000000000 })
    .withMessage("price must be less than 100"),
  check("priceAfterDiscount")
    .optional()
    .isNumeric()
    .withMessage("Product price after discount must be a number")
    .toFloat()
    .custom((value, { req }) => {
      if (req.body.price <= value) {
        throw new Error(`priceAfterDiscount must be lower than price`);
      }
      return true;
    }),
  check("colors")
    .optional()
    .isArray()
    .withMessage("colors must be array of strings"),
  check("images")
    .optional()
    .isArray()
    .withMessage("images must be array of strings"),
  check("imageCover").notEmpty().withMessage("image cover must be required"),
  check("quantity")
    .notEmpty()
    .withMessage("Quantity must be required")
    .isNumeric()
    .withMessage("Product quantity must be a number "),
  check("sold")
    .optional()
    .isNumeric()
    .withMessage("Product sold must be a number"),
  check("category")
    .notEmpty()
    .withMessage("Producy must belong to category")
    .isMongoId()
    .withMessage("category id must be required") //check category in database or not
    .custom(async (categoryId) => {
      const category = await Category.findById(categoryId);
      if (!category) {
        throw new Error(`Cannot find category with ID ${categoryId}`);
      }
    }),
  check("subcategory")
    .optional()
    .isMongoId()
    .withMessage("subcategory id must be required")
    //check subCategories in database or not
    .custom(async (subCategories) => {
      const existingSubCategories = await subCategory.find({
        _id: { $exists: true, $in: subCategories },
      });
      if (existingSubCategories.length !== subCategories.length) {
        throw new Error(`Cannot find one or more subcategories`);
      }
    })
    // check if subCategories already includes in categories or not
    .custom(async (value, { req }) => {
      const subCategoriesIdInDB = [];
      const subCategories = await subCategory.find({
        category: req.body.category,
      });
      subCategories.forEach((cat) => {
        subCategoriesIdInDB.push(cat._id.toString());
      });
      const checker = await value.every((val) =>
        subCategoriesIdInDB.includes(val)
      );
      if (!checker) {
        throw new Error(`subcategories must be belong to category`);
      }
    }),
  check("brand")
    .optional()
    .isMongoId()
    .withMessage("brand id must be required"),
  check("rating")
    .optional()
    .isNumeric()
    .withMessage("rating must be a number")
    .isLength({ min: 1 })
    .withMessage("Rating must be greater than 1")
    .isLength({ max: 5 })
    .withMessage("Rating must be less than 5"),
  check("ratingsQuantity")
    .optional()
    .isNumeric()
    .withMessage("ratingsQuantity must be a number"),
  validatorMiddleware,
];
