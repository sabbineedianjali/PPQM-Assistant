const express = require("express");
const router = express.Router();

const { analyzeIssue } = require("../controllers/analyzeController");

router.post("/", analyzeIssue);

module.exports = router;