const multer = require("multer");
const ApiError = require("../middlewares/errormiddleware.js");

const uploadSingleImage = (fieldName) => {
  //1) disk Storage
  // const multerStorage = multer.diskStorage({
  //   destination: function (req, file, cb) {
  //     cb(null, "uploads/categories");
  //   },
  //   filename: function (req, file, cb) {
  //     const ext = file.mimetype.split("/")[1];
  //     const filename = `category-${uuidv4()}-${Date.now()}.${ext}`;
  //     cb(null, filename);
  //   },
  // });

  //2) memory Storage
  const multerStorage = multer.memoryStorage();
  // check file is image or not
  const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {
      cb(null, true);
    } else {
      cb(new ApiError("Only images allowed ", 400), false);
    }
  };
  const upload = multer({ storage: multerStorage, fileFilter: fileFilter });
  // middleware upload categories images
  return upload.single(fieldName);
};
const uploadImages = () => {
  //2) memory Storage
  const multerStorage = multer.memoryStorage();
  // // check file is image or not
  // const fileFilter = (req, file, cb) => {
  //   if (file.mimetype.startsWith("image")) {
  //     cb(null, true);
  //   } else {
  //     cb(new ApiError("Only images allowed ", 400), false);
  //   }
  // };
  const upload = multer({ storage: multerStorage });
  // middleware upload  images
  return upload.fields([
    {
      name: "imageCover",
      maxCount: 1,
    },
    {
      name: "images",
      maxCount: 5,
    },
  ]);
};
module.exports = {
  uploadSingleImage,
  uploadImages,
};
