const mills = require("../data/mills");

const getMills = (req, res) => {
  res.json({
    success: true,
    mills: mills
  });
};

module.exports = {
  getMills
};