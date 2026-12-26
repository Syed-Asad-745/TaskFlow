import express from "express";
import pool from "./config/db.js";

const app = express();
const PORT = 3000;

// pool
//   .query(`SELECT NOW()`)
//   .then((result) => {
//     console.log("Database connected: ", result.rows[0]);
//   })
//   .catch((error) => {
//     console.error("Database connection failed: ", error.message);
//   });

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "TaskFlow API is running!",
  });
});




app.listen(PORT, () => {
  console.log(`TaskFlow server running at port: ${PORT}`);
});
