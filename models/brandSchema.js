const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const brand = new Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Category required "],
      minLength: [3, "Too short  category name "],
      maxLength: [32, "Too long  category name "],
      unique: [true, "category must be unique "],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const brands = mongoose.model("brand", brand);

// export the model
module.exports = brands;
