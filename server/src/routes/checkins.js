const express = require("express");
const { auth } = require("../middleware/auth");
const { toggleCheckin } = require("../controllers/checkinsController");

const router = express.Router();

router.post("/toggle", auth, toggleCheckin);

module.exports = router;
