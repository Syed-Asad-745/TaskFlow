// taskRoutes.js
import express from "express";
import pool from "../config/db.js";
import requireAuth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/tasks", requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const result = await pool.query(
      `
      SELECT * FROM tasks
      WHERE user_id = $1;
      `,
      [userId],
    );
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Fetch tasks error:", error);
    return res.status(500).json({ error: "Database error" });
  }
});

router.post("/tasks", requireAuth, async (req, res) => {
  const { title } = req.body;
  const userId = req.session.userId;
  if (typeof title !== "string" || title.trim().length === 0) {
    return res.status(400).json({ error: "Task title is required" });
  }
  try {
    const result = await pool.query(
      `
      INSERT INTO tasks (user_id, title)
      VALUES ($1, $2)
      RETURNING *;
      `,
      [userId, title],
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Create task error:", error);
    return res.status(500).json({ error: "Database error" });
  }
});

router.patch("/tasks/:id", requireAuth, async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.session.userId;
    const { completed } = req.body;
    if (typeof completed !== "boolean") {
      return res.status(400).json({
        error: "Completed must be a boolean",
      });
    }
    const result = await pool.query(
      `
      UPDATE tasks
      SET completed = $1
      WHERE id = $2 AND user_id = $3
      RETURNING *;
      `,
      [completed, taskId, userId],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Update task error:", error);
    return res.status(500).json({ error: "Database error" });
  }
});

router.delete("/tasks/:id", requireAuth, async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.session.userId;
    const result = await pool.query(
      `
      DELETE FROM tasks
      WHERE id = $1 AND user_id = $2;
      `,
      [taskId, userId],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    return res.status(204).send();
  } catch (error) {
    console.error("Delete task error:", error);
    return res.status(500).json({ error: "Database error" });
  }
});

export default router;
