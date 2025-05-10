const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: "Lesson", required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "QrStudent", required: true },
  timestamp: { type: Date, default: Date.now },
});


// Create a unique compound index to prevent duplicate lesson-student combinations
attendanceSchema.index({ lessonId: 1, studentId: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
