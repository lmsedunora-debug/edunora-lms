const LessonModel = require("../lib/lesson");
const express = require("express");
const connectToDataBase = require("../lib/mongodb");  

const router = express.Router();

// Create a new lesson
router.post("/createLesson", async (req, res) => {

  try {
    const { title, teacherId, subject } = req.body;
    await connectToDataBase(); // Ensure DB connection

    const lesson = new LessonModel({ title, teacherId, subject });
    await lesson.save();

    res.status(201).json({ message: "Lesson created successfully", lesson });
  } catch (error) {
    console.error("Error creating lesson:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Fetch all lessons for a specific teacher
router.get("/getLessonsByTeacher/:teacherId", async (req, res) => {

  try {
    await connectToDataBase(); // Ensure DB connection
    const lessons = await LessonModel.find({ teacherId: req.params.teacherId }).exec();
    res.status(200).json(lessons);
  } catch (error) {
    console.error("Error fetching lessons:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});
router.get("/getLessonById/:lessonId", async (req, res) => {

    try {
      await connectToDataBase(); // Ensure DB connection
      const lesson = await LessonModel.findById(req.params.lessonId);
      if (!lesson) return res.status(404).json({ message: "Lesson not found" });
  
      res.status(200).json(lesson);
    } catch (error) {
      console.error("Error fetching lesson:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

module.exports = router;
