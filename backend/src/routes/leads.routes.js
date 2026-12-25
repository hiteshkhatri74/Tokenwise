const express = require("express");
const router = express.Router();

const { createLead } = require("../controllers/leads.controllers");

router.post("/", createLead);

module.exports = router;