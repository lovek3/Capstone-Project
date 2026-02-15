const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function register(req, res) {
  const { name, email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });

  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) return res.status(409).json({ error: "Email already in use" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name: name || "", email, passwordHash });

  return res.json({ user: { id: user._id, name: user.name, email: user.email } });
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ userId: String(user._id) }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
}

async function me(req, res) {
  const user = await User.findById(req.user.id).select("_id name email");
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user: { id: user._id, name: user.name, email: user.email } });
}

module.exports = { register, login, me };
