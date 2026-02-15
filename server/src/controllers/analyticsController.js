const Habit = require("../models/Habit");
const Checkin = require("../models/Checkin");
const { computeStreaks } = require("../utils/streaks");

function isoDaysBack(n) {
  const out = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
    d.setUTCDate(d.getUTCDate() - i);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const da = String(d.getUTCDate()).padStart(2, "0");
    out.push(`${y}-${m}-${da}`);
  }
  return out;
}

async function summary(req, res) {
  const habits = await Habit.find({ userId: req.user.id, archived: false }).sort({ createdAt: -1 });
  const habitIds = habits.map(h => String(h._id));

  const checkins = await Checkin.find({ userId: req.user.id, habitId: { $in: habitIds } }).select("habitId date");
  const byHabit = new Map();
  for (const c of checkins) {
    const hid = String(c.habitId);
    if (!byHabit.has(hid)) byHabit.set(hid, []);
    byHabit.get(hid).push(c.date);
  }

  const last7 = isoDaysBack(7);
  const last30 = isoDaysBack(30);

  const data = habits.map(h => {
    const dates = byHabit.get(String(h._id)) || [];
    const set = new Set(dates);
    const weekDone = last7.filter(d => set.has(d)).length;
    const monthDone = last30.filter(d => set.has(d)).length;

    return {
      habitId: h._id,
      title: h.title,
      description: h.description,
      streaks: computeStreaks(dates),
      completion: {
        week: { done: weekDone, total: 7, percent: Math.round((weekDone / 7) * 100) },
        month: { done: monthDone, total: 30, percent: Math.round((monthDone / 30) * 100) }
      }
    };
  });

  res.json({ habits: data });
}

async function habitAnalytics(req, res) {
  const habitId = req.params.habitId;
  const habit = await Habit.findOne({ _id: habitId, userId: req.user.id });
  if (!habit) return res.status(404).json({ error: "Habit not found" });

  const checkins = await Checkin.find({ userId: req.user.id, habitId }).select("date").sort({ date: 1 });
  const dates = checkins.map(c => c.date);

  const last30 = isoDaysBack(30);
  const set = new Set(dates);
  const series = last30.map(d => ({ date: d, done: set.has(d) ? 1 : 0 }));

  res.json({ habit: { id: habit._id, title: habit.title }, dates, streaks: computeStreaks(dates), series });
}

module.exports = { summary, habitAnalytics };
