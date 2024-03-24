const { check } = require("express-validator"); // check ==> check in body or param or query
const validatorMiddleware = require("../../middlewares/validtorMiddleware");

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
    .withMessage("Too long  subcategory name"),
  check("category")
    .notEmpty()
    .withMessage("subCategory must be belong to category")
    .isMongoId()
    .withMessage("Invalid category id format"),
  validatorMiddleware,
];
