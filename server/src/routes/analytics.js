const express = require("express");
const { auth } = require("../middleware/auth");
const { summary, habitAnalytics } = require("../controllers/analyticsController");

const router = express.Router();

router.get("/summary", auth, summary);
router.get("/habit/:habitId", auth, habitAnalytics);

module.exports = router;
