
const app = require("express")();
const fs = require("fs");
const cors =  require("cors");
const express = require('express')


const mongoose = require("mongoose");



const studentsRouter = require("./controllers/studentController");
const qrStudentsRouter = require("./controllers/qrStudentController");
const attendanceRouter = require("./controllers/attendanceController");
const authRouter = require("./controllers/auth/authController");
const teacherRouter = require("./controllers/teacherController")
const videoRouter = require("./controllers/videoController")
const adminRouter = require("./controllers/adminController")
const coursesRouter = require("./controllers/courseController")
const enrollmentRouter = require("./controllers/enrollmentController")
const accessCodesRouter = require("./controllers/accessCodes")
const usersRouter =  require("./controllers/usersController")
const authAdminRouter = require("./controllers/auth/authAdminController");
const authTeacherRouter = require("./controllers/auth/authTeacherController");
const jwtTeacherAuth = require("./Middlewares/jwtTeacherAuth");

const jwtAuth = require("./Middlewares/jwtAuth");
const analyticsRouter = require("./controllers/analyticsController")
const lessonRouter = require("./controllers/lessonsController")


  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use("/api" ,studentsRouter);
  app.use("/api/qrStudent" ,qrStudentsRouter);
  app.use("/api/attendance" ,attendanceRouter);
  app.use("/api/lessons" ,lessonRouter);
  app.use("/api/auth" ,authRouter);
  app.use("/api",videoRouter)
  app.use("/api",teacherRouter)
  app.use("/api",adminRouter)
  app.use("/api",coursesRouter)
  app.use("/api",enrollmentRouter)
  app.use("/api",accessCodesRouter)
  
  app.use("/api/auth",jwtAuth) 
  app.use("/api",usersRouter)
  app.use("/api/auth/admin",authAdminRouter)
  //teachers admin
  app.use("/api/authTeacher",jwtTeacherAuth) // jwt middleware
  app.use("/api/authTeacher/teacher",authTeacherRouter)
  app.use("/api",analyticsRouter)
  
  app.get("/api/test", (req, res) => {
    res.status(200).json({ message: "API is working!" });
});

app.use((err, req, res, next) => {
  console.error("Global error handler:", err.stack);
  res.status(500).json({ error: "Internal Server Error" ,err });
});


  
  
  app.use("/api", teacherRouter)


module.exports = app; 
//module.exports = app;