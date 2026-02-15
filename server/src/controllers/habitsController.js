const Habit = require("../models/Habit");

async function listHabits(req, res) {
  const habits = await Habit.find({ userId: req.user.id, archived: false }).sort({ createdAt: -1 });
  res.json(habits);
}

async function createHabit(req, res) {
  const { title, description } = req.body || {};
  if (!title) return res.status(400).json({ error: "Title required" });

  const habit = await Habit.create({ userId: req.user.id, title, description: description || "" });
  res.json(habit);
}

async function updateHabit(req, res) {
  const habit = await Habit.findOne({ _id: req.params.id, userId: req.user.id });
  if (!habit) return res.status(404).json({ error: "Habit not found" });

  const { title, description, archived } = req.body || {};
  if (typeof title === "string") habit.title = title;
  if (typeof description === "string") habit.description = description;
  if (typeof archived === "boolean") habit.archived = archived;

  await habit.save();
  res.json(habit);
}

async function deleteHabit(req, res) {
  const habit = await Habit.findOne({ _id: req.params.id, userId: req.user.id });
  if (!habit) return res.status(404).json({ error: "Habit not found" });

  await habit.deleteOne();
  res.json({ ok: true });
}

module.exports = { listHabits, createHabit, updateHabit, deleteHabit };
