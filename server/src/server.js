// server.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectPgSimple from "connect-pg-simple";
import session from "express-session";
import pool from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
const PORT = 3000;
const pgSession = connectPgSimple(session);

app.use(
  cors({
    origin: "https://task-flow-pied-nu.vercel.app",
    credentials: true,
  }),
);

app.use(express.json());

app.set("trust proxy", 1);
const isProduction = process.env.VERCEL_ENV === "production";

app.use(
  session({
    store: new pgSession({
      pool: pool,
      tableName: "session",
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "TaskFlow API is running!",
  });
});

app.use("/api", taskRoutes);
app.use("/api", authRoutes);

app.listen(PORT, () => {
  console.log(`TaskFlow server running at port: ${PORT}`);
});
