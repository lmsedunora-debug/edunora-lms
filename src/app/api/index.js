import express from "express";
import serverless from "serverless-http";
import cors from "cors";
import mongoose from "mongoose";

import studentsRouter from "./controllers/studentController.js";
import authRouter from "./controllers/auth/authController.js";
import teacherRouter from "./controllers/teacherController.js";
import videoRouter from "./controllers/videoController.js";
import adminRouter from "./controllers/adminController.js";
import coursesRouter from "./controllers/courseController.js";
import enrollmentRouter from "./controllers/enrollmentController.js";
import accessCodesRouter from "./controllers/accessCodes.js";
import usersRouter from "./controllers/usersController.js";
import authAdminRouter from "./controllers/auth/authAdminController.js";
import authTeacherRouter from "./controllers/auth/authTeacherController.js";
import jwtTeacherAuth from "./Middlewares/jwtTeacherAuth.js";
import jwtAuth from "./Middlewares/jwtAuth.js";
import analyticsRouter from "./controllers/analyticsController.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", studentsRouter);
app.use("/api/auth", authRouter);
app.use("/api/auth",jwtAuth) 
app.use("/api", videoRouter);
app.use("/api", teacherRouter);
app.use("/api", adminRouter);
app.use("/api", coursesRouter);
app.use("/api", enrollmentRouter);
app.use("/api", accessCodesRouter);
app.use("/api", usersRouter);
app.use("/api/auth/admin", authAdminRouter);
app.use("/api/authTeacher", jwtTeacherAuth);
app.use("/api/authTeacher/teacher", authTeacherRouter);
app.use("/api", analyticsRouter);

// Test Route
app.get("/api/test", (req, res) => {
    res.status(200).json({ message: "API is working!" });
});

// Export Express as a serverless function for Vercel
export default serverless(app);



/*const app = require("express")();
const fs = require("fs");
const cors =  require("cors");
const express = require('express')


const mongoose = require("mongoose");



const studentsRouter = require("./controllers/studentController");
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


  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use("/api" ,studentsRouter);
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
  
  app.get("/api/test" , async(req,res)=>{
    res.status(200).json({
      message: 'it is working',
    });
  })

  
  
  app.use("/api", teacherRouter)


module.exports = app; 
//module.exports = app;*/