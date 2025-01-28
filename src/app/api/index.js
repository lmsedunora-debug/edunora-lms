const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// 🔥 Fix API Route Structure
const authAdminRouter = require("./controllers/auth/authAdminController");
app.use("/api/auth/admin", authAdminRouter);

app.get("/api/test", (req, res) => {
  res.status(200).json({ message: "API is working!" });
});

module.exports = app;
