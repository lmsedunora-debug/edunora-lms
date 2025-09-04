const express = require("express");
const mongoose = require("mongoose");
const enrollmentModel = require("../lib/enrollment");
const studentModel = require("../lib/student");
const courseModel = require("../lib/course"); // Add course model for course linking
const videoModel = require("../lib/video"); // Add video model for video linking
const accessCodeModel = require("../lib/accessCode"); // Add access code model
const connectToDataBase = require("../lib/mongodb");
const teacherModel = require("../lib/teacher"); // Add teacher model for teacher linking

const router = express.Router();

// Get enrollment details by student phone number (updated to include access codes)
router.get("/enrollment-by-phone/:phoneNumber", async (req, res) => {
  try {
    await connectToDataBase(); // Ensure DB connection
    const { phoneNumber } = req.params;

    // Find the student with the given phone number
    const student = await studentModel.findOne({ phoneNumber });

    if (!student) {
      return res.status(404).json({ message: "Student not found with this phone number" });
    }

    // Fetch enrollment data for the student
    const enrollmentData = await enrollmentModel
      .findOne({ studentId: student._id })
      .populate("studentId", "name phoneNumber") // Populate student name and phone
      .populate("coursesEnrolled.courseId", "title description") // Populate course details
      .populate("videosWatched.videoId", "title description"); // Populate video details

    // Fetch access codes used by this student
    const accessCodesData = await accessCodeModel.find({
      'codes.assignedTo': student._id
    }).populate('videoId', 'title description');

    // Format access codes data with usage dates
    const accessCodes = [];
    accessCodesData.forEach(accessCodeDoc => {
      accessCodeDoc.codes.forEach(code => {
        if (code.assignedTo && code.assignedTo.toString() === student._id.toString()) {
          // Find when this video was watched by the student
          const videoWatched = enrollmentData.videosWatched.find(
            video => video.videoId._id.toString() === accessCodeDoc.videoId._id.toString()
          );
          
          // Get usage dates - if used multiple times, we'll show the enrollment date
          const usageDates = [];
          if (videoWatched) {
            // Add the main enrollment date
            usageDates.push(new Date(videoWatched.watchedAt).toLocaleDateString());
            
            // If used multiple times, add additional dates (you can customize this logic)
            if (code.usageCount > 1) {
              for (let i = 1; i < code.usageCount; i++) {
                // Add additional usage dates (you can modify this to store actual dates)
                const additionalDate = new Date(videoWatched.watchedAt);
                additionalDate.setDate(additionalDate.getDate() + i); // Example: add days
                usageDates.push(additionalDate.toLocaleDateString());
              }
            }
          }

          accessCodes.push({
            code: code.code,
            status: code.status,
            usageCount: code.usageCount,
            videoId: accessCodeDoc.videoId._id,
            videoTitle: accessCodeDoc.videoId.title,
            videoDescription: accessCodeDoc.videoId.description,
            usageDates: usageDates,
            firstUsedAt: videoWatched ? videoWatched.watchedAt : null
          });
        }
      });
    });

    if (!enrollmentData) {
      return res.status(404).json({ message: "Enrollment data not found for this student" });
    }

    // Format the response
    const response = {
      student: {
        id: student._id,
        name: student.name,
        phoneNumber: student.phoneNumber,
      },
      courses: enrollmentData.coursesEnrolled.map((course) => ({
        id: course.courseId._id,
        title: course.courseId.title,
        description: course.courseId.description,
        enrolledAt: course.enrolledAt,
      })),
      videosWatched: enrollmentData.videosWatched.map((video) => ({
        id: video.videoId._id,
        title: video.videoId.title,
        description: video.videoId.description,
        watchedAt: video.watchedAt,
      })),
      accessCodes: accessCodes, // Add access codes to the response
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error fetching enrollment by phone number:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Post enrollment data based on student ID and video watched
router.post("/enroll-student", async (req, res) => {
  try {
    await connectToDataBase(); // Ensure DB connection
    const { studentId, videosWatched } = req.body; // Expect student ID and videosWatched array in the request body

    // Find the student by ID
    console.log('Enrollment - Student ID:', studentId);
    console.log('Enrollment - Student ID type:', typeof studentId);
    
    // Convert string ID to ObjectId if needed
    let studentObjectId = studentId;
    if (typeof studentId === 'string' && mongoose.Types.ObjectId.isValid(studentId)) {
      studentObjectId = new mongoose.Types.ObjectId(studentId);
      console.log('Enrollment - Converted to ObjectId:', studentObjectId);
    }
    
    const student = await studentModel.findById(studentObjectId);
    console.log('Enrollment - Found student:', student ? 'Yes' : 'No');
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Iterate over the videosWatched array
    for (const { videoId, watchedAt } of videosWatched) {
      // Find the video to get course information
      const video = await videoModel.findById(videoId);
      if (!video) {
        return res.status(404).json({ message: `Video with ID ${videoId} not found` });
      }

      // Find the course associated with this video
      const course = await courseModel.findById(video.courseId);
      if (!course) {
        return res.status(404).json({ message: `Course for video ${videoId} not found` });
      }

      // Check if the student is already enrolled in this course
      let enrollment = await enrollmentModel.findOne({ studentId: student._id });

      // If no enrollment data exists, create a new enrollment document
      if (!enrollment) {
        enrollment = new enrollmentModel({
          studentId: student._id,
          coursesEnrolled: [
            {
              courseId: course._id,
              enrolledAt: new Date(),
            },
          ],
          videosWatched: [
            {
              videoId: video._id,
              watchedAt,
            },
          ],
        });
      } else {
        // Update the student's enrollment with the new course and video
        const courseExists = enrollment.coursesEnrolled.some(
          (courseEntry) => courseEntry.courseId.toString() === course._id.toString()
        );

        if (!courseExists) {
          enrollment.coursesEnrolled.push({
            courseId: course._id,
            enrolledAt: new Date(),
          });
        }

        const videoExists = enrollment.videosWatched.some(
          (videoEntry) => videoEntry.videoId.toString() === video._id.toString()
        );

        if (!videoExists) {
          enrollment.videosWatched.push({
            videoId: video._id,
            watchedAt,
          });
        }
      }

      // Save the enrollment
      await enrollment.save();
    }

    res.status(200).json({ message: "Student enrolled successfully for the provided videos" });
  } catch (error) {
    console.error("Error enrolling student:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get enrolled courses for a specific student by ID
router.get("/student/enrolled-courses/:studentId", async (req, res) => {
  console.log("Enrolled courses route hit with studentId:", req.params.studentId);
  try {
    await connectToDataBase();
    const { studentId } = req.params;

    // Validate student ID
    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ message: "Invalid student ID format" });
    }

    // Find the student
    const student = await studentModel.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Fetch enrollment data for the student
    const enrollmentData = await enrollmentModel
      .findOne({ studentId: student._id })
      .populate("coursesEnrolled.courseId")
      .populate("videosWatched.videoId", "title description courseId");

    if (!enrollmentData) {
      // Return empty enrollment data if no enrollment exists
      return res.status(200).json({
        student: {
          id: student._id,
          name: student.name,
          phoneNumber: student.phoneNumber,
        },
        courses: [],
        videosWatched: [],
        totalCourses: 0,
        totalVideos: 0
      });
    }

    console.log("Enrollment data found:", enrollmentData);
    console.log("Courses enrolled:", enrollmentData.coursesEnrolled);
    if (enrollmentData.coursesEnrolled.length > 0) {
      console.log("First course enrolled:", enrollmentData.coursesEnrolled[0]);
      console.log("First course courseId:", enrollmentData.coursesEnrolled[0].courseId);
      console.log("First course courseId type:", typeof enrollmentData.coursesEnrolled[0].courseId);
      console.log("First course courseId keys:", Object.keys(enrollmentData.coursesEnrolled[0].courseId || {}));
    }

    // Get teacher names for courses
    const coursesWithTeachers = await Promise.all(
      enrollmentData.coursesEnrolled.map(async (course) => {
        console.log("Processing course:", course);
        console.log("Course courseId:", course.courseId);
        
        let teacherName = "Unknown Teacher";
        if (course.courseId && course.courseId.teacherId) {
          const teacher = await teacherModel.findById(course.courseId.teacherId);
          teacherName = teacher?.name || "Unknown Teacher";
        }

        // Return the complete course data, similar to get-courseand-teachername endpoint
        return {
          ...course.courseId.toObject(), // Include all course fields
          teacherName: teacherName,
          enrolledAt: course.enrolledAt,
        };
      })
    );

    console.log("Courses with teachers:", coursesWithTeachers);

    // Format the response
    const response = {
      student: {
        id: student._id,
        name: student.name,
        phoneNumber: student.phoneNumber,
      },
      courses: coursesWithTeachers,
      videosWatched: enrollmentData.videosWatched.map((video) => ({
        id: video.videoId._id,
        title: video.videoId.title,
        description: video.videoId.description,
        courseId: video.videoId.courseId,
        watchedAt: video.watchedAt,
      })),
      totalCourses: coursesWithTeachers.length,
      totalVideos: enrollmentData.videosWatched.length
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error fetching enrolled courses:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
