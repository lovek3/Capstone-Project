const express = require("express");
const { auth } = require("../middleware/auth");
const { listHabits, createHabit, updateHabit, deleteHabit } = require("../controllers/habitsController");

const router = express.Router();

router.get("/", auth, listHabits);
router.post("/", auth, createHabit);
router.patch("/:id", auth, updateHabit);
router.delete("/:id", auth, deleteHabit);

module.exports = router;
