const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const user = new Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "name required "],
      minLength: [3, "Too short name "],
      maxLength: [32, "Too long name "],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    email: {
      type: String,
      trim: true,
      required: [true, "name required "],
      unique: [true, "email must be unique "],
      lowercase: true,
    },
    profileImage: String,
    phone: String,
    password: {
      type: String,
      required: [true, "password required "],
      minLength: [8, "Too short password "],
      maxLength: [32, "Too long password "],
    },
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
      lowercase: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("user", user);

// export the model
module.exports = User;
