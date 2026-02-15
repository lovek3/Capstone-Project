require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const habitsRoutes = require("./routes/habits");
const checkinRoutes = require("./routes/checkins");
const analyticsRoutes = require("./routes/analytics");
const quoteRoutes = require("./routes/quote");

const { errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || true,
  credentials: false
}));
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true, name: "Daily Habit Tracker API" }));

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitsRoutes);
app.use("/api/checkins", checkinRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/quote", quoteRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

async function start() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Missing MONGODB_URI. Copy .env.example -> .env and fill it.");
    process.exit(1);
  }
  await mongoose.connect(uri);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
