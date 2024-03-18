const express = require("express");
const morgan = require("morgan");
const categoryRoutes = require("./routes/categoryRoute.js");
const dbConnection = require("./config/database");
const dotenv = require("dotenv");
const app = express();
dotenv.config({
  path: "config.env",
});
// Port setup
const port = process.env.PORT || 3001;
// Connect to MongoDB
dbConnection();

// Middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Morgan middleware
if (process.env.NODE_ENV === "development") {
  console.log(`mode ${process.env.NODE_ENV}`);
  app.use(morgan("dev"));
}

// Mount category routes
app.use("/api/v1/categories", categoryRoutes);

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
