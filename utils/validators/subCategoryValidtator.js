const { check } = require("express-validator"); // check ==> check in body or param or query
const validatorMiddleware = require("../../middlewares/validtorMiddleware");
const slugify = require("slugify");

exports.getSubSpecificCategoryValidator = [
  check("id")
    .isMongoId()
    .withMessage("Invalid SubCategory id format")
    .notEmpty()
    .withMessage(" SubCategory required"),
  validatorMiddleware,
];
exports.updateSubCategoryValidator = [
  check("id")
    .isMongoId()
    .withMessage("Invalid subCategory id")
    .notEmpty()
    .withMessage("SubCategory id is requried"),
  check("name").custom((value, { req }) => {
    req.body.slug = slugify(value);
    return true;
  }),
  validatorMiddleware,
];
exports.deleteSubCategoryValidator = [
  check("id")
    .isMongoId()
    .withMessage("Invalid subCategory id")
    .notEmpty()
    .withMessage("SubCategory id is requried"),
  validatorMiddleware,
];
exports.createSubCategoryValidator = [
  check("name")
    .notEmpty()
    .withMessage(" subCategory required")
    .isLength({ min: 2 })
    .withMessage("Too short  subcategory name ")
    .isLength({ max: 32 })
    .withMessage("Too long  subcategory name")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  check("category")
    .notEmpty()
    .withMessage("subCategory must be belong to category")
    .isMongoId()
    .withMessage("Invalid category id format"),
  validatorMiddleware,
];
