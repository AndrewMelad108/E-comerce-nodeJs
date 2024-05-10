const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError.js");
const ApiFeature = require("../utils/apiFeatures.js");
const getAll = (Model) =>
  asyncHandler(async (req, res, next) => {
    const countDocument = await Model.countDocuments();
    const apiFeature = new ApiFeature(Model.find(), req.query)
      .filter()
      .pagination(countDocument)
      .sort()
      .search()
      .limitFields();
    // Execute query
    const { monogoQuery, paginationObj } = apiFeature;
    let allDocuments = await monogoQuery;
    res.status(200).json({
      success: true,
      result: allDocuments.length,
      ...paginationObj,
      data: allDocuments,
    });
  });
const getOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    let document = await Model.findById(id);
    if (!document) {
      return next(new ApiError(`${Model} not found`, 404));
    }
    let responseObject = { success: true };
    responseObject[Model] = document;
    res.status(200).json(responseObject);
  });
const deleteOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    let document = await Model.findByIdAndDelete(
      { _id: id },
      {},
      {
        new: false,
      }
    );
    if (!document) {
      return next(new ApiError(`${Model} not found`, 404));
    }
    res.status(204).send();
  });
const updateOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    if (req.body.password) {
      const filterPassword = { ...req.body };
      delete filterPassword["password"];
    }
    const { id } = req.params;
    let document = await Model.findByIdAndUpdate(
      { _id: id }, // get data by id
      req.body.password ? { ...filterPassword } : { ...req.body }, //updateDocument
      {
        new: true, // return new Document
      }
    );
    if (!document) {
      return next(new ApiError(`${Model} not found`, 404));
    }
    res.status(200).json({ data: document });
  });
const addOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const document = await Model.create({
      ...req.body,
    });
    res.status(201).json({ success: true, data: document });
  });
module.exports = {
  deleteOne,
  updateOne,
  addOne,
  getOne,
  getAll,
};
