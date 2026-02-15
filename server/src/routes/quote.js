const express = require("express");
const { todayQuote } = require("../controllers/quoteController");

const router = express.Router();

router.get("/today", todayQuote);

module.exports = router;
