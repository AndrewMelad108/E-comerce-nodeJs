const mongoose = require("mongoose");
const Schema = mongoose.Schema;
//slug   ==>> بيشيل المسافات ويقلب - عشان تكون احسن
const subCategory = new Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Category required "],
      minLength: [2, "Too short  category name "],
      maxLength: [32, "Too long  category name "],
      unique: [true, "category must be unique "],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "category",
      required: [true, "subCategory must be belong to parent category"],
    },
  },
  { timestamps: true }
);

const subCategorys = mongoose.model("subCategory", subCategory);

// export the model
module.exports = subCategorys;
