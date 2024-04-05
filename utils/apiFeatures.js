class ApiFeature {
  constructor(monogoQuery, queryString) {
    this.monogoQuery = monogoQuery;
    this.queryString = queryString;
  }
  filter() {
    const excludeFilters = ["page", "limit", "fields", "sort", "word"];
    const filterQuery = { ...this.queryString };
    excludeFilters.forEach((item) => {
      delete filterQuery[item];
    });
    let filterQueryAsString = JSON.stringify(filterQuery);
    filterQueryAsString = filterQueryAsString.replace(
      /\b(gte|lte|gt|lt)\b/g,
      (match) => `$${match}`
    );
    this.monogoQuery = this.monogoQuery.find(JSON.parse(filterQueryAsString));
    return this;
  }
  pagination(docsCounters) {
    const limit = this.queryString.limit * 1 || 5;
    const page = this.queryString.page * 1 || 1;
    const skip = (page - 1) * limit;
    const paginationObj = {};
    paginationObj.cuurentPage = page;
    paginationObj.limit = limit;
    paginationObj.totalPages = Math.ceil(docsCounters / limit);
    if (limit < docsCounters) {
      paginationObj.nextPage = page + 1;
    }
    if (skip > 0) {
      paginationObj.prevPage = page - 1;
    }
    this.paginationObj = paginationObj;
    this.monogoQuery = this.monogoQuery.skip(skip).limit(limit);

    return this;
  }
  sort() {
    if (this.queryString.sort) {
      const sortQuery = this.queryString.sort.split(",").join(" "); // sort more than field
      this.monogoQuery = this.monogoQuery.sort(sortQuery);
    } else {
      this.monogoQuery = this.monogoQuery.sort("-createdAt");
    }
    return this;
  }
  search(modelName) {
    if (this.queryString.word) {
      let query = {};
      if (modelName && modelName === "products") {
        query.$or = [
          { title: { $regex: this.queryString.word, $options: "i" } },
          { description: { $regex: this.queryString.word, $options: "i" } },
        ];
      } else {
        query.$or = [
          { name: { $regex: this.queryString.word, $options: "i" } },
        ];
      }

      this.monogoQuery = this.monogoQuery.find(query);
    }
    return this;
  }
  limitFields() {
    if (this.queryString.fields) {
      const fieldsQuery = this.queryString.fields.split(",").join(" "); // sort more than field
      this.monogoQuery = this.monogoQuery.select(fieldsQuery);
    } else {
      this.monogoQuery = this.monogoQuery.sort({
        createdAt: -1,
      });
    }
    return this;
  }
}
module.exports = ApiFeature;
