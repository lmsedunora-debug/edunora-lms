const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const StudentModel = require("../../lib/student");
const TeacherModel = require("../../lib/teacher");
const AdminModel = require("../../lib/admin");
const connectToDataBase = require("../../lib/mongodb");
const EnrollmentModel = require("../../lib/enrollment"); // Added EnrollmentModel
const CourseModel = require("../../lib/course"); // Added CourseModel
const VideoModel = require("../../lib/video"); // Added VideoModel

require('dotenv').config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET; // Use environment variables in production

// Helper function to determine user type
const findUserByEmail = async (email) => {
  await connectToDataBase();
  let user = await StudentModel.findOne({ email }).exec();
  if (!user) user = await TeacherModel.findOne({ email }).exec();
  if (!user) user = await AdminModel.findOne({ email }).exec();
  return user;
};

// Register Route
router.post("/register", async (req, res) => {
  const { name, email, password, role, phoneNumber, parentContact, subjects, permissions } = req.body;

  try {
    await connectToDataBase();

    // Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user based on role
    let newUser;
    if (role === "student") {
      newUser = new StudentModel({ name, email, password: hashedPassword, phoneNumber, parentContact });
    } else if (role === "teacher") {
      newUser = new TeacherModel({ name, email, password: hashedPassword, phoneNumber, subjects});
    } else if (role === "admin") {
      newUser = new AdminModel({ name, email, password: hashedPassword, phoneNumber, permissions });
    } else {
      return res.status(400).json({ message: "Invalid role" });
    }

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error registering user" });
  }
});

// Student Registration Route
router.post("/register-student", async (req, res) => {
  const { name, email, password, phoneNumber, parentContact } = req.body;

  try {
    await connectToDataBase();

    // Validate required fields
    if (!name || !email || !password || !phoneNumber) {
      return res.status(400).json({ message: "Name, email, password, and phone number are required" });
    }

    // Check if email already exists
    const existingStudent = await StudentModel.findOne({ email }).exec();
    if (existingStudent) {
      return res.status(400).json({ message: "A student with this email already exists" });
    }

    // Check if phone number already exists
    const existingPhone = await StudentModel.findOne({ phoneNumber }).exec();
    if (existingPhone) {
      return res.status(400).json({ message: "A student with this phone number already exists" });
    }

    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new student
    const newStudent = new StudentModel({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      phoneNumber: phoneNumber.trim(),
      parentContact: parentContact ? parentContact.trim() : "",
      role: "student"
    });

    await newStudent.save();

    res.status(201).json({ 
      message: "Student registered successfully",
      student: {
        id: newStudent._id,
        name: newStudent.name,
        email: newStudent.email,
        phoneNumber: newStudent.phoneNumber
      }
    });
  } catch (error) {
    console.error("Student registration error:", error);
    res.status(500).json({ message: "Error registering student. Please try again." });
  }
});

// Login Route
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid credentials" });

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: user.constructor.modelName.toLowerCase() }, JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({ token, message: "Login successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error logging in" });
  }
});

const isDeviceRegistered = (devices, newDevice) => {
 // console.log("devces "+JSON.stringify(devices))
  return devices.includes(newDevice);
};

// Login Route for students
router.post("/student/login", async (req, res) => {
  const { email, password, deviceId, deviceType } = req.body;
  const newDevice = `${deviceType}-${deviceId}`; // Example: "laptop-xyz123"
  //console.log("device type: "+deviceType+" deviceID: " + deviceId)
  try {
    await connectToDataBase();
    const user = await StudentModel.findOne({ email }).exec();
    if (!user) return res.status(404).json({ message: "User not found" });

    // Verify Password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid credentials" });

    const registeredDevices = user.devices || [];
    //console.log("bolean if the same id is in db: "+isDeviceRegistered(registeredDevices, newDevice))

    // ✅ Step 1: Allow login if device is already registered
    if (isDeviceRegistered(registeredDevices, newDevice)) {
      const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
      return res.status(200).json({ token, message: "Login successful" });
    }

    // ✅ Step 2: Check if the student can register this device
    const hasLaptop = registeredDevices.some((d) => d.startsWith("laptop"));
    const hasMobile = registeredDevices.some((d) => d.startsWith("mobile"));
    //console.log("hasLaptop: " + hasLaptop);
    //console.log("hasMobile: " + hasMobile);


    if (registeredDevices.length < 2) {
      // Enforce one laptop + one mobile rule
      if ((deviceType === "laptop" && hasLaptop) || (deviceType === "mobile" && hasMobile)) {
        return res.status(403).json({ message: `Only one ${deviceType} is allowed per student` });
      }

      // Register the new device
      user.devices.push(newDevice);
      await user.save();

      const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
      return res.status(200).json({ token, message: "Device registered, login successful" });
    }

    // ✅ Step 3: If two devices exist, deny login
    return res.status(403).json({ message: "Maximum device limit reached. Log in from a registered device." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error logging in" });
  }
});

// Change Password Route for Students
router.post("/change-password", async (req, res) => {
  const { studentId, currentPassword, newPassword } = req.body;

  try {
    await connectToDataBase();

    // Find the student
    const student = await StudentModel.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Verify current password
    const isCurrentPasswordValid = await bcrypt.compare(currentPassword, student.password);
    if (!isCurrentPasswordValid) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    // Hash the new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update the password
    student.password = hashedNewPassword;
    await student.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ message: "Error changing password" });
  }
});

// Get Student Profile Data
router.get("/student-profile/:studentId", async (req, res) => {
  const { studentId } = req.params;

  try {
    await connectToDataBase();

    // Find the student
    const student = await StudentModel.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Get enrollment data
    const enrollment = await EnrollmentModel.findOne({ studentId })
      .populate("coursesEnrolled.courseId", "title description")
      .populate("videosWatched.videoId", "title description");

    // Calculate statistics
    const totalCoursesEnrolled = enrollment?.coursesEnrolled?.length || 0;
    const totalVideosWatched = enrollment?.videosWatched?.length || 0;
    const accountAge = Math.floor((Date.now() - new Date(student.createdAt).getTime()) / (1000 * 60 * 60 * 24)); // days

    const profileData = {
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        phoneNumber: student.phoneNumber,
        parentContact: student.parentContact,
        role: student.role,
        devices: student.devices,
        createdAt: student.createdAt,
        accountAge: accountAge
      },
      statistics: {
        totalCoursesEnrolled,
        totalVideosWatched,
        accountAge
      },
      enrollments: enrollment?.coursesEnrolled || [],
      videosWatched: enrollment?.videosWatched || []
    };

    res.status(200).json(profileData);
  } catch (error) {
    console.error("Error fetching student profile:", error);
    res.status(500).json({ message: "Error fetching student profile" });
  }
});

// Get Teacher Profile Data
router.get("/teacher-profile/:teacherId", async (req, res) => {
  const { teacherId } = req.params;

  try {
    await connectToDataBase();

    // Find the teacher
    const teacher = await TeacherModel.findById(teacherId);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    // Get teacher's courses
    const courses = await CourseModel.find({ teacherId }).exec();
    const courseIds = courses.map(course => course._id);
    
    // Debug: Check teacher and courses
    console.log('Teacher Profile - Teacher found:', {
      teacherId,
      teacherIdType: typeof teacherId,
      teacherName: teacher.name,
      coursesFound: courses.length,
      courseIds: courseIds,
      courseIdsTypes: courseIds.map(id => typeof id)
    });

    // Get videos created by teacher
    const videos = await VideoModel.find({ courseId: { $in: courseIds } }).exec();

    // Get total students enrolled in teacher's courses
    const enrollments = await EnrollmentModel.find({
      "coursesEnrolled.courseId": { $in: courseIds }
    }).populate("studentId", "name email");

    // Calculate unique students enrolled in teacher's courses
    let totalStudentsEnrolled = 0;
    
    if (courseIds.length > 0) {
      // Use MongoDB aggregation for more accurate counting
      const studentCountResult = await EnrollmentModel.aggregate([
        {
          $match: {
            "coursesEnrolled.courseId": { $in: courseIds }
          }
        },
        {
          $group: {
            _id: "$studentId"
          }
        },
        {
          $count: "totalStudents"
        }
      ]);
      
      totalStudentsEnrolled = studentCountResult.length > 0 ? studentCountResult[0].totalStudents : 0;
      
      // Debug logging
      console.log('Teacher Profile Debug:', {
        teacherId,
        courseIds: courseIds.length,
        courseIdsArray: courseIds,
        enrollmentsFound: enrollments.length,
        totalStudentsEnrolled,
        studentCountResult
      });
      
      // Additional debugging: Check what enrollments actually contain
      if (enrollments.length > 0) {
        console.log('Sample enrollment data:', {
          firstEnrollment: {
            studentId: enrollments[0].studentId,
            coursesEnrolled: enrollments[0].coursesEnrolled,
            coursesEnrolledLength: enrollments[0].coursesEnrolled.length
          }
        });
      }
      
      // Check if there are any enrollments at all in the system
      const totalEnrollments = await EnrollmentModel.countDocuments();
      console.log('Total enrollments in system:', totalEnrollments);
      
      // Check if there are any enrollments with coursesEnrolled
      const enrollmentsWithCourses = await EnrollmentModel.countDocuments({
        "coursesEnrolled.0": { $exists: true }
      });
      console.log('Enrollments with courses:', enrollmentsWithCourses);
    }

    // Keep the old logic as fallback for debugging
    const uniqueStudents = new Set();
    enrollments.forEach(enrollment => {
      enrollment.coursesEnrolled.forEach(courseEnrollment => {
        if (courseIds.includes(courseEnrollment.courseId.toString())) {
          uniqueStudents.add(enrollment.studentId._id.toString());
        }
      });
    });
    
    console.log('Fallback count:', uniqueStudents.size);

    // Calculate statistics
    const totalCourses = courses.length;
    const totalVideos = videos.length;
    const accountAge = Math.floor((Date.now() - new Date(teacher.createdAt).getTime()) / (1000 * 60 * 60 * 24)); // days

    // Get recent courses (last 5)
    const recentCourses = courses
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    // Get recent videos (last 5)
    const recentVideos = videos
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const profileData = {
      teacher: {
        id: teacher._id,
        name: teacher.name,
        email: teacher.email,
        phoneNumber: teacher.phoneNumber,
        subjects: teacher.subjects,
        createdAt: teacher.createdAt,
        accountAge: accountAge
      },
      statistics: {
        totalCourses,
        totalVideos,
        totalStudentsEnrolled,
        accountAge
      },
      recentCourses,
      recentVideos
    };

    res.status(200).json(profileData);
  } catch (error) {
    console.error("Error fetching teacher profile:", error);
    res.status(500).json({ message: "Error fetching teacher profile" });
  }
});

module.exports = router;
