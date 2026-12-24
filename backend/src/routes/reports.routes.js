const express = require("express");
const router = express.Router();

const { createReport } = require("../controllers/reports.controller");
const validateWorkloads = require("../middleware/validateWorkloads");

// Validate workload data before creating report
router.post("/", validateWorkloads, createReport);

module.exports = router;