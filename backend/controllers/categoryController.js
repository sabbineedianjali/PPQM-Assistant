const categories = require("../data/categories");

const getCategories = (req, res) => {
  res.json({
    success: true,
    categories
  });
};

module.exports = {
  getCategories
};