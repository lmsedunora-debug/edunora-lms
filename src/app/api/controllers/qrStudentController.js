const QrStudentModel = require("../lib/qrStudent");
const express = require("express");
const connectToDataBase = require("../lib/mongodb");  

const router = express.Router();

// Register a new student & generate QR code
router.post("/registerQrStudent", async (req, res) => {
  try {
    const { name, parentContact, grade , email } = req.body;
    await connectToDataBase(); // Ensure DB connection

    // Check if student already exists
    const existingStudent = await QrStudentModel.findOne({ name, parentContact, grade , email}).exec();
    if (existingStudent) return res.status(400).json({ message: "Student already registered." });

    const newStudent = new QrStudentModel({ name, parentContact, grade , email });
    await newStudent.save();

    res.status(200).json({ message: "Student registered successfully", student: newStudent });
  } catch (error) {
    console.error("Error registering student:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// Fetch student details including QR code
router.get("/getStudentById/:studentId", async (req, res) => {
    const { studentId } = req.params;
  try {
    await connectToDataBase(); // Ensure DB connection
    const query = { studentId };
    const student = await QrStudentModel.findById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });

    res.status(200).json(student);
  } catch (error) {
    console.error("Error fetching student:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
