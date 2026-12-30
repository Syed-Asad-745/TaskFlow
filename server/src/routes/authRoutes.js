// authRoutes.js
import express from "express";
import bcrypt from "bcrypt";
import pool from "../config/db.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body ?? {};
    if (typeof username !== "string" || typeof password !== "string") {
      return res.status(400).json({
        error: "Username and password are invalid",
      });
    }
    const trimmedUsername = username.trim();
    if (trimmedUsername.length === 0 || trimmedUsername.length > 50) {
      return res.status(400).json({ error: "Username must be 1-50 characters" });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: "Password must contain at least 8 characters" });
    }
    const password_hash = await bcrypt.hash(password, 12);
    const result = await pool.query(
      `
      INSERT INTO users (username, password_hash)
      VALUES ($1, $2)
      RETURNING id, username, created_at;
      `,
      [trimmedUsername, password_hash],
    );

    return res.status(201).json({
      message: "Registration successful",
      user: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        error: "Username already exists",
      });
    }
    console.error("Registration error: ", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body ?? {};
    if (typeof username !== "string" || typeof password !== "string") {
      return res.status(400).json({
        error: "Username and password are required",
      });
    }
    const trimmedUsername = username.trim();
    if (trimmedUsername.length === 0 || trimmedUsername.length > 50) {
      return res.status(400).json({ error: "Username must be 1-50 characters" });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: "Password must contain at least 8 characters" });
    }

    const result = await pool.query(
      `
      SELECT id, username, password_hash, created_at
      FROM users
      WHERE username = $1;
      `,
      [trimmedUsername],
    );
    const user = await result.rows[0];
    if (!user) {
      return res.status(401).json({
        error: "Invalid username or password",
      });
    }
    const authenticated = await bcrypt.compare(password, user.password_hash);
    if (!authenticated) {
      return res.status(400).json({ error: "Invalid username or password" });
    }
    await new Promise((resolve, reject) => {
      req.session.regenerate((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
    req.session.userId = user.id;
    await new Promise((resolve, reject) => {
      req.session.save((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        created_at: user.created_at,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

router.get("/me", async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ error: "Unauthenticated user" });
    return res.status(200).json({ userId: userId });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});


router.post("/logout", async (req, res) => {
  try {
    if (!req.session) {
      return res.status(200).json({ message: "Already logged out" });
    }

    await new Promise((resolve, reject) => {
      req.session.destroy((error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    res.clearCookie("connect.sid", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});


export default router;
