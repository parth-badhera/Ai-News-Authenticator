const express = require("express");
const { analyzeNews } = require("../controllers/analyze.controller");

const router = express.Router();

router.post("/", analyzeNews);

module.exports = router;
