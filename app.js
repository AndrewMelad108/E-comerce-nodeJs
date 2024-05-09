const path = require("path");
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const dotenv = require("dotenv");

const categoryRoutes = require("./routes/categoryRoute.js");
const subCategoryRoutes = require("./routes/subCategoryRoute.js");
const brandRoutes = require("./routes/brandRoute.js");
const productRoutes = require("./routes/productRoute.js");
const userRoutes = require("./routes/userRoute.js");
const authRoutes = require("./routes/authRoute.js");

const dbConnection = require("./config/database");
const ApiError = require("./utils/apiError");
const globalError = require("./middlewares/errormiddleware.js");
const app = express();
dotenv.config({
  path: "config.env",
});

// Connect to MongoDB
dbConnection();

// Middleware
app.use(express.static(path.join(__dirname, "uploads"))); // merged with express.static uploads
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Morgan middleware
if (process.env.NODE_ENV === "development") {
  console.log(`mode ${process.env.NODE_ENV}`);
  app.use(morgan("dev"));
}

const corsOpts = {
  origin: "*",
  methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
};

app.use(cors(corsOpts));
// Mount application routes
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/subcategories", subCategoryRoutes);
app.use("/api/v1/brands", brandRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);

//handle Error in route is not supported
app.all("*", (req, res, next) => {
  next(new ApiError(`Cannot find route : ${req.originalUrl}`, 400));
});

//Global error handler Middleware for express
app.use(globalError);
//

// Port setup
const port = process.env.PORT || 3001;
const server = app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
// handle Rejections outside express
process.on("unhandledRejection", (err, req, res) => {
  console.error("unhandledRejection", err);
  server.close(() => {
    console.log("shutting down", err);
    process.exit(1);
  });
});
