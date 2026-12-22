import express from "express";

const app = express();
const PORT = 3000;

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "TaskFlow API is running!",
  });
});

app.listen(PORT, () => {
  console.log(`TaskFlow server running at port: ${PORT}`);
});
