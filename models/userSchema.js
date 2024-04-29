const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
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
    passwordResetCode: String,
    passwordResetCodeExpires: String,
    passwordResetVerified: Boolean,
    password: {
      type: String,
      required: [true, "password required "],
      minLength: [8, "Too short password "],
      maxLength: [32, "Too long password "],
    },
    passwordChangedAt: Date,
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin", "manager"],
      lowercase: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);
user.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
user.post("init", function (doc) {
  if (doc.profileImage) {
    const imageUrl = `${process.env.DEPLOYMENT_URL}/users/${doc.profileImage}`;
    doc.profileImage = imageUrl;
  }
});
user.post("save", function (doc) {
  if (doc.profileImage) {
    const imageUrl = `${process.env.DEPLOYMENT_URL}/users/${doc.profileImage}`;
    doc.profileImage = imageUrl;
  }
});
const User = mongoose.model("user", user);
// export the model
module.exports = User;
