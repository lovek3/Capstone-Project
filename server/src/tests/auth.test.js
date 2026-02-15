const request = require("supertest");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("../routes/auth");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

beforeAll(async () => {
  if (!process.env.MONGODB_URI) return;
  await mongoose.connect(process.env.MONGODB_URI);
});

afterAll(async () => {
  try { await mongoose.connection.close(); } catch {}
});

test("register and login returns token", async () => {
  if (!process.env.MONGODB_URI) return;
  const email = `test_${Date.now()}@example.com`;
  const password = "Passw0rd!";

  const reg = await request(app).post("/api/auth/register").send({ name: "Test", email, password });
  expect(reg.statusCode).toBe(200);

  const login = await request(app).post("/api/auth/login").send({ email, password });
  expect(login.statusCode).toBe(200);
  expect(login.body.token).toBeTruthy();
});
