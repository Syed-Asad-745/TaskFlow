import express, { response } from "express";
import pool from "./config/db.js";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "TaskFlow API is running!",
  });
});

app.get("/api/tasks", async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT * FROM tasks;`,
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
    console.error(error);
  }
});

app.post("/api/tasks", async (req, res) => {
  const { user_id, title } = req.body;
  try {
    const result = await pool.query(
      `
      INSERT INTO tasks (user_id, title)
      VALUES ($1, $2)
      RETURNING *;`,
      [user_id, title],
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
    console.error(error);
  }
});

app.patch("/api/tasks/:id", async (req, res) => {
  const task_id = req.params.id;
  const { completed } = req.body;
  try {
    const result = await pool.query(
      `
      UPDATE tasks
      SET completed = $1
      WHERE id = $2
      RETURNING *;`,
      [completed, task_id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
    console.error(error);
  }
});

app.delete("/api/tasks/:id", async (req, res) => {
  const task_id = req.params.id;
  try {
    const result = await pool.query(
      `
      DELETE FROM tasks WHERE id = $1;`,
      [task_id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Database error" });
    console.error(error);
  }
});

app.listen(PORT, () => {
  console.log(`TaskFlow server running at port: ${PORT}`);
});
