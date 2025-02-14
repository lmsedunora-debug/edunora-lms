const AttendanceModel = require("../lib/attendance");
const QrStudentModel = require("../lib/qrStudent");
const LessonModel = require("../lib/lesson");
const express = require("express");
const connectToDataBase = require("../lib/mongodb");  

const router = express.Router();


// Mark Attendance by Scanning QR Code
// router.post("/markAttendance", async (req, res) => {

//   try {
//     const { lessonId, qrCode } = req.body;
//     await connectToDataBase(); // Ensure DB connection

//     // Find student by QR code
//     const student = await QrStudentModel.findOne({ qrCode }).exec();
//     if (!student) return res.status(404).json({ message: "Student not found" });

//     // Check if student is already marked for this lesson
//     const existingRecord = await AttendanceModel.findOne({ lessonId, studentId: student._id });
//     if (existingRecord) return res.status(400).json({ message: "Student already marked present" });

//     // Save attendance record
//     const attendance = new AttendanceModel({ lessonId, studentId: student._id });
//     await attendance.save();

//     res.status(201).json({ message: "Attendance recorded successfully", attendance });
//   } catch (error) {
//     console.error("Error marking attendance:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

router.post("/markAttendance", async (req, res) => {
    try {
      const { lessonId, qrCode } = req.body;
      await connectToDataBase(); // Ensure DB connection
  
      // Extract student ID from QR code URL
      const studentId = qrCode.split("/").pop(); // Get the last part of the URL
  
      // Find student by ID
      const student = await QrStudentModel.findById(studentId).exec();
      if (!student) return res.status(404).json({ message: "Student not found" });
  
      // Check if student is already marked for this lesson
      const existingRecord = await AttendanceModel.findOne({ lessonId, studentId: student._id });
      if (existingRecord) return res.status(400).json({ message: "Student already marked present" });
  
      // Save attendance record
      const attendance = new AttendanceModel({ lessonId, studentId: student._id });
      await attendance.save();
  
      res.status(201).json({ message: "Attendance recorded successfully", attendance });
    } catch (error) {
      console.error("Error marking attendance:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  

// Fetch students who attended a specific lesson
router.get("/getAttendanceByLesson/:lessonId", async (req, res) => {
  try {
    const { lessonId } = req.params;
    await connectToDataBase(); // Ensure DB connection

    const attendanceRecords = await AttendanceModel.find({ lessonId }).populate("studentId", "name email grade");

    res.status(200).json(attendanceRecords);
  } catch (error) {
    console.error("Error fetching attendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;

