const mongoose = require("mongoose");
const Schema = mongoose.Schema;
//slug   ==>> بيشيل المسافات ويقلب - عشان تكون احسن
const category = new Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Category required "],
      minLength: [3, "Too short  category name "],
      maxLength: [32, "Too long  category name "],
      unique: [true, "category must be unique "],
    },
    image: String,
    slug: {
      type: String,
      lowercase: true,
    },
  },
  { timestamps: true }
);
// findAllCategory / findOneCategory
category.post("init", function (doc) {
  if (doc.image) {
    const imageUrl = `${process.env.DEPLOYMENT_URL}/categories/${doc.image}`;
    doc.image = imageUrl;
  }
});
category.post("save", function (doc) {
  if (doc.image) {
    const imageUrl = `${process.env.DEPLOYMENT_URL}/categories/${doc.image}`;
    doc.image = imageUrl;
  }
});
const categorys = mongoose.model("category", category);

// export the model
module.exports = categorys;
