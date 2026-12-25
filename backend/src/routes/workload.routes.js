const express = require("express");
const router = express.Router();

const { parseWorkload } = require("../controllers/workload.controller");
const { aiLimiter } = require("../middleware/rateLimiter");
const { checkDailySpendLimit } = require("../middleware/dailySpendLimit");

router.post("/parse",aiLimiter, checkDailySpendLimit, parseWorkload);

module.exports = router;