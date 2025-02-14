const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: "Lesson", required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "QrStudent", required: true },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Attendance", attendanceSchema);
