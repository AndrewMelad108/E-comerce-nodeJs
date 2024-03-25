const { check } = require("express-validator"); // check ==> check in body or param or query
const validatorMiddleware = require("../../middlewares/validtorMiddleware");
exports.getProductValidator = [
  check("id").isMongoId().withMessage("Invalid Product id"),
  validatorMiddleware,
];
exports.updateBrandValidator = [
  check("title")
    .notEmpty()
    .withMessage("Title required")
    .isLength({ min: 3 })
    .withMessage("Too short  Product title ")
    .isLength({ max: 32 })
    .withMessage("Too long  Product title"),
  check("description")
    .notEmpty()
    .withMessage("Description is  requried")
    .isLength({ min: 20 })
    .withMessage("Too short  Product description "),
  check("price")
    .notEmpty()
    .withMessage("price is  requried")
    .isFloat({ min: 1, max: 20 })
    .withMessage("Too short  Product price "),
  check("priceAfterDiscount")
    .optional()
    .isNumeric()
    .toFloat()
    .withMessage("Product price after discount must be a number")
    .custom((value, { req }) => {
      if (req.body.price <= value) {
        return new Error(`priceAfterDiscount must be lower than price`);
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
  check("quantity")
    .notEmpty()
    .withMessage("Quantity must be required")
    .isNumeric()
    .withMessage("Product quantity must be a number "),
  check("sold")
    .optional()
    .isNumeric()
    .withMessage("Product sold must be a number"),
  check("imageCover").notEmpty().withMessage("image cover must be required"),
  check("category")
    .notEmpty()
    .withMessage("category cover must be required")
    .isMongoId()
    .withMessage("category id must be required"),
  check("rating")
    .notEmpty()
    .withMessage("rating cover must be required")
    .isFloat({ min: 1, max: 5 })
    .withMessage("Too short  Product rating "),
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
    .withMessage("Too long  Product title"),
  check("description")
    .notEmpty()
    .withMessage("Description is  requried")
    .isLength({ min: 20 })
    .withMessage("Too short  Product description "),
  check("price")
    .notEmpty()
    .withMessage("price is  requried")
    .isFloat({ min: 1, max: 20 })
    .withMessage("Too short  Product price "),
  check("quantity").notEmpty().withMessage("Quantity must be required"),
  check("sold").notEmpty().withMessage("sold is  requried"),
  check("imageCover").notEmpty().withMessage("image cover must be required"),
  check("category")
    .notEmpty()
    .withMessage("category cover must be required")
    .isMongoId()
    .withMessage("category id must be required"),
  check("rating")
    .notEmpty()
    .withMessage("rating cover must be required")
    .isFloat({ min: 1, max: 5 })
    .withMessage("Too short  Product rating "),
  validatorMiddleware,
];
