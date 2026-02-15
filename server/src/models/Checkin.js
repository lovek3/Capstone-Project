const mongoose = require("mongoose");

const CheckinSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true, required: true },
    habitId: { type: mongoose.Schema.Types.ObjectId, ref: "Habit", index: true, required: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    done: { type: Boolean, default: true },
  },
  { timestamps: true }
);

CheckinSchema.index({ habitId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Checkin", CheckinSchema);
