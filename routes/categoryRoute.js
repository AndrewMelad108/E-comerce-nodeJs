const express = require("express");
const router = express.Router();
const {
  get_all_Categories,
  add_category,
} = require("../controllers/categoryMethods.js");

router.route("/").get(get_all_Categories).post(add_category);

module.exports = router;
