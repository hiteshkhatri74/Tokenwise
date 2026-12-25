const express = require("express");
const router = express.Router();

const { createReport, getSharedReport } = require("../controllers/reports.controller");
const validateWorkloads = require("../middleware/validateWorkloads");

// Validate workload data before creating report
router.post("/", validateWorkloads, createReport);

router.get("/share/:shareToken", getSharedReport);

module.exports = router;