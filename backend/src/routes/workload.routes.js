const express = require("express");
const router = express.Router();

const { parseWorkload } = require("../controllers/workload.controller");

router.post("/parse", parseWorkload);

module.exports = router;