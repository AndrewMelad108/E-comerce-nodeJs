const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const product = new Schema(
  {
    title: {
      type: String,
      trim: true,
      required: [true, "Category required "],
      minLength: [3, "Too short  product title "],
      maxLength: [32, "Too long  product title "],
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
      minLength: [20, "Too short  product description "],
    },
    price: {
      type: Number,
      required: [true, "Price must be required"],
      max: [20, "Too long  product price "],
    },
    priceAfterDiscount: {
      type: Number,
    },
    quantity: {
      type: Number,
      required: [true, "Quantity must be required"],
    },
    sold: {
      type: Number,
      required: [true, "Quantity must be required"],
      default: 0,
    },
    colors: [String],
    images: [String],
    imageCover: {
      type: String,
      required: [true, "image cover must be required"],
    },
    category: {
      type: mongoose.Schema.ObjectId,
      required: [true, "Product must be belong to category"],
      ref: "category",
    },
    subcategory: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "subCategory",
      },
    ],
    brand: {
      type: mongoose.Schema.ObjectId,
      ref: "brand",
    },
    rating: {
      type: Number,
      required: [true, "Rating must be required"],
      min: [1, "Rating must be greater than 1"],
      max: [5, "Rating must be less than 5"],
      default: 1,
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const products = mongoose.model("product", product);

// export the model
module.exports = products;
