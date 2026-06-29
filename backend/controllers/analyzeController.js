const analysis = require("../data/analysis");

const analyzeIssue = (req, res) => {
  const { issue, heatNumber } = req.body;

  const result = analysis[issue];

  if (!result) {
    return res.status(404).json({
      success: false,
      message: "Issue not found"
    });
  }

  res.json({
    success: true,
    heatNumber,
    issue,
    severity: result.severity,
    rootCause: result.rootCause,
    recommendation: result.recommendation
  });
};

module.exports = {
  analyzeIssue
};