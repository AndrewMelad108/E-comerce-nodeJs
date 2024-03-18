const mongoose = require("mongoose");
const express = require("express");
const dotenv = require("dotenv");
dotenv.config({
  path: "config.env",
});
// Port setup
const app = express();
const dbConnection = () => {
  mongoose
    .connect(process.env.DB_URL)
    .then((result) => {
      console.log(`Database connected ${result.connection.host}`);
    })
    .catch((error) => {
      console.log(`Database Error ${error}`);
    });
};
module.exports = dbConnection;
