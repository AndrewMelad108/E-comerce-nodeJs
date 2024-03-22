const { check } = require("express-validator"); // check ==> check in body or param or query
const validatorMiddleware = require("../../middlewares/validtorMiddleware");
exports.getCategoryValidator = [
  check("id").isMongoId().withMessage("Invalid category id"),
  validatorMiddleware,
];
exports.updateCategoryValidator = [
  check("id").isMongoId().withMessage("Invalid category id"),
  validatorMiddleware,
];

exports.deleteCategoryValidator = [
  check("id").isMongoId().withMessage("Invalid category id"),
  validatorMiddleware,
];

exports.createCategoryValidator = [
  check("name")
    .notEmpty()
    .withMessage("Category required")
    .isLength({ min: 3 })
    .withMessage("Too short  category name ")
    .isLength({ max: 32 })
    .withMessage("Too long  category name"),
  validatorMiddleware,
];
