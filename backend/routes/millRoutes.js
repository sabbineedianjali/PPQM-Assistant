const express = require("express");
const router = express.Router();

const { getMills } = require("../controllers/millController");

router.get("/", getMills);

module.exports = router;