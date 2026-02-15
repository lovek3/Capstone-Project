const Checkin = require("../models/Checkin");
const Habit = require("../models/Habit");

async function toggleCheckin(req, res) {
  const { habitId, date } = req.body || {};
  if (!habitId || !date) return res.status(400).json({ error: "habitId and date required" });

  const habit = await Habit.findOne({ _id: habitId, userId: req.user.id });
  if (!habit) return res.status(404).json({ error: "Habit not found" });

  const existing = await Checkin.findOne({ habitId, date });
  if (existing) {
    await existing.deleteOne();
    return res.json({ done: false });
  } else {
    await Checkin.create({ userId: req.user.id, habitId, date, done: true });
    return res.json({ done: true });
  }
}

module.exports = { toggleCheckin };
