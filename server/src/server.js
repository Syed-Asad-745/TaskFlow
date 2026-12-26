import express from "express";
import pool from "./config/db.js";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "TaskFlow API is running!",
  });
});

app.get("/api/tasks", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM tasks`);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(PORT, () => {
  console.log(`TaskFlow server running at port: ${PORT}`);
});
