// src/app/api/controllers/auth/authAdminController.js

const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const AdminModel = require("../../lib/admin");
const connectToDataBase = require("../../lib/mongodb");

const router = express.Router();

// Helper function to find admin by email
const findAdminByEmail = async (email) => {
  await connectToDataBase();
  return await AdminModel.findOne({ email }).exec();
};

// -------------------- LOGIN ROUTE --------------------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await findAdminByEmail(email);
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    // Compare password with hashed password
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid credentials" });

    // Make sure JWT_SECRET exists
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not defined in .env");
      return res.status(500).json({ message: "Server configuration error" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: admin._id, role: "admin", email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({ token, message: "Login successful" });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Error logging in" });
  }
});

module.exports = router;
