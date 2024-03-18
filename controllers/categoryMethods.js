const category = require("../models/categorySchema.js");
const slugify = require("slugify");

const get_all_Categories = (req, res) => {
  category.find().then((categories) => {
    res.json(categories);
  });
};

const add_category = async (req, res) => {
  try {
    const { name } = req.body;
    console.log(name);
    const newCategory = await category.create({
      name: name,
      slug: slugify(name),
    });
    res.status(201).json({ success: true, data: newCategory });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

module.exports = {
  get_all_Categories,
  add_category,
};
