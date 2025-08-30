
const express = require('express')
const next = require('next')
const cors =  require("cors");
require('dotenv').config();

//const mainRouter = require("./src/pages/api/Routes/main")
const studentsRouter = require("./src/app/api/controllers/studentController");
const qrStudentsRouter = require("./src/app/api/controllers/qrStudentController");
const attendanceRouter = require("./src/app/api/controllers/attendanceController");
const authRouter = require("./src/app/api/controllers/auth/authController");
const teacherRouter = require("./src/app/api/controllers/teacherController")
const videoRouter = require("./src/app/api/controllers/videoController")
const adminRouter = require("./src/app/api/controllers/adminController")
const coursesRouter = require("./src/app/api/controllers/courseController")
const enrollmentRouter = require("./src/app/api/controllers/enrollmentController")
const accessCodesRouter = require("./src/app/api/controllers/accessCodes")
const usersRouter =  require("./src/app/api/controllers/usersController")
const authAdminRouter = require("./src/app/api/controllers/auth/authAdminController");
const authTeacherRouter = require("./src/app/api/controllers/auth/authTeacherController");
const jwtTeacherAuth = require("./src/app/api/Middlewares/jwtTeacherAuth");

const jwtAuth = require("./src/app/api/Middlewares/jwtAuth");
const analyticsRouter = require("./src/app/api/controllers/analyticsController")
const lessonsRouter = require("./src/app/api/controllers/lessonsController")
const seedData = require('./src/app/api/lib/seeder');

const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

// database stuff

const mongoose = require("mongoose");

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/edunora-lms';


// Connect to MongoDB
mongoose.connect(mongoURI, {
    connectTimeoutMS: 60000,
    socketTimeoutMS: 60000,
    serverSelectionTimeoutMS: 60000,
    maxPoolSize: 10,
    minPoolSize: 1,
    family: 4, // Force IPv4
})
    .then(() => {
        console.log("Connected successfully to MongoDB");

        // Run seeder here after successful connection
        //return seedData();
        console.log('Seeder disabled - using existing data');
    })
    .then(() => {
        console.log('Seeding completed successfully.');
    })
    .catch(err => {
        console.error('Error during connection or seeding:', err);
    })
    .catch(err => {
        console.error('Error during connection or seeding:', err);
    });

const db = mongoose.connection;

// Extra error handling for unexpected connection issues
db.on("error", console.error.bind(console, "MongoDB connection error:"));


const fs = require("fs");



app.prepare()
.then(() => {
  const server = express()
  server.use(cors());

  server.use(express.json());
  server.use(express.urlencoded({ extended: true }));

  server.use("/api" ,studentsRouter);
  server.use("/api/qrStudent" ,qrStudentsRouter);
  server.use("/api/lessons" ,lessonsRouter);
  server.use("/api/attendance" ,attendanceRouter);
  server.use("/api/auth" ,authRouter);
  server.use("/api",videoRouter)
  server.use("/api",teacherRouter)
  server.use("/api",adminRouter)
  server.use("/api",coursesRouter)
  server.use("/api",enrollmentRouter)
  server.use("/api",accessCodesRouter)
  
  server.use("/api/auth",jwtAuth) 
  server.use("/api",usersRouter)
  server.use("/api/auth/admin",authAdminRouter)
  //teachers admin
  server.use("/api/authTeacher",jwtTeacherAuth) // jwt middleware
  server.use("/api/authTeacher/teacher",authTeacherRouter)
  server.use("/api",analyticsRouter)

  server.get("/api/test", (req, res) => {
    res.status(200).json({ message: "API is working!" });
});
  
  server.use("/api", teacherRouter)
  server.get('*', (req, res) => {
    return handle(req, res)
  })

  server.listen(3000, (err) => {
    if (err) throw err
    console.log('> Ready on http://localhost:3000')
  })
})
.catch((ex) => {
  console.error(ex.stack)
  process.exit(1)
})