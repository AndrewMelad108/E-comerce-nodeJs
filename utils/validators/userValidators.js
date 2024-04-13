const { check } = require("express-validator"); // check ==> check in body or param or query
const validatorMiddleware = require("../../middlewares/validtorMiddleware");
const slugify = require("slugify");
const User = require("../../models/userSchema");
const bcrypt = require("bcrypt");
exports.getUserValidator = [
  check("id").isMongoId().withMessage("Invalid User id"),
  validatorMiddleware,
];
exports.updateUserValidator = [
  check("id").isMongoId().withMessage("Invalid User id"),
  check("name")
    .optional()
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  check("email")
    .optional()
    .isEmail()
    .withMessage("invalid email address")
    .custom(async (value) => {
      const user = await User.findOne({ email: value });
      if (user) {
        throw new Error("email already exists");
      }
    }),
  check("phone")
    .optional()
    .isMobilePhone(["ar-EG", "ar-SA"])
    .withMessage("Please enter a Egyptian phone number  or Saudi phone number"),
  check("role").optional(),
  validatorMiddleware,
];
exports.deleteUserValidator = [
  check("id").isMongoId().withMessage("Invalid User id"),
  validatorMiddleware,
];
exports.createUserValidator = [
  check("name")
    .notEmpty()
    .withMessage("User required")
    .isLength({ min: 3 })
    .withMessage("Too short  User name ")
    .isLength({ max: 32 })
    .withMessage("Too long  User name")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  check("email")
    .notEmpty()
    .withMessage("email requried")
    .isEmail()
    .withMessage("invalid email address")
    .custom(async (value) => {
      const user = await User.findOne({ email: value });
      if (user) {
        throw new Error("email already exists");
      }
    }),
  check("phone")
    .optional()
    .isMobilePhone(["ar-EG", "ar-SA"])
    .withMessage("Please enter a Egyptian phone number  or Saudi phone number"),
  check("password")
    .notEmpty()
    .withMessage("password required")
    .isStrongPassword({
      minLength: 6,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      returnScore: false,
      pointsPerUnique: 1,
      pointsPerRepeat: 0.5,
      pointsForContainingLower: 10,
      pointsForContainingUpper: 10,
      pointsForContainingNumber: 10,
      pointsForContainingSymbol: 10,
    })
    .custom((password, { req }) => {
      if (password !== req.body.confirmPassword) {
        throw new Error("Password confirmation incorrect");
      }
      return true;
    }),
  check("confirmPassword")
    .notEmpty()
    .withMessage("confirmPassword required")
    .isStrongPassword({
      minLength: 6,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      returnScore: false,
      pointsPerUnique: 1,
      pointsPerRepeat: 0.5,
      pointsForContainingLower: 10,
      pointsForContainingUpper: 10,
      pointsForContainingNumber: 10,
      pointsForContainingSymbol: 10,
    })
    .withMessage(
      "confirmPassword must be include letters, numbers , symbols and at least 6 characters"
    ),
  check("role").optional(),
  validatorMiddleware,
];
exports.changePasswordValidator = [
  check("id").isMongoId().withMessage("Invalid User id"),
  check("confirmPassword")
    .notEmpty()
    .withMessage("confirmPassword required")
    .isStrongPassword({
      minLength: 6,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      returnScore: false,
      pointsPerUnique: 1,
      pointsPerRepeat: 0.5,
      pointsForContainingLower: 10,
      pointsForContainingUpper: 10,
      pointsForContainingNumber: 10,
      pointsForContainingSymbol: 10,
    })
    .withMessage(
      "confirmPassword must be include letters, numbers , symbols and at least 6 characters"
    ),
  check("password")
    .notEmpty()
    .withMessage("password required")
    .isStrongPassword({
      minLength: 6,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      returnScore: false,
      pointsPerUnique: 1,
      pointsPerRepeat: 0.5,
      pointsForContainingLower: 10,
      pointsForContainingUpper: 10,
      pointsForContainingNumber: 10,
      pointsForContainingSymbol: 10,
    })
    .withMessage(
      "password must be include letters, numbers , symbols and at least 6 characters"
    )
    .custom(async (password, { req }) => {
      const user = await User.findOne({ _id: req.params.id });
      if (!user) {
        throw new Error("User not found");
      }
      // compare current password with new password
      if (req.body.currentPassword) {
        const match = await bcrypt.compare(
          req.body.currentPassword,
          user.password
        );
        if (!match) {
          throw new Error("current password is incorrect");
        }
      }
      // compare current password with confirm password
      if (password !== req.body.confirmPassword) {
        throw new Error("Password confirmation incorrect");
      }
      return true;
    }),
  check("currentPassword")
    .notEmpty()
    .withMessage("currentPassword required")
    .isStrongPassword({
      minLength: 6,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      returnScore: false,
      pointsPerUnique: 1,
      pointsPerRepeat: 0.5,
      pointsForContainingLower: 10,
      pointsForContainingUpper: 10,
      pointsForContainingNumber: 10,
      pointsForContainingSymbol: 10,
    })
    .withMessage(
      "currentPassword must be include letters, numbers , symbols and at least 6 characters"
    ),
  validatorMiddleware,
];
