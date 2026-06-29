const issues = require("../data/issues");

const getIssues = (req, res) => {
  const category = req.query.category;

  res.json({
    success: true,
    issues: issues[category] || []
  });
};

module.exports = {
  getIssues
};