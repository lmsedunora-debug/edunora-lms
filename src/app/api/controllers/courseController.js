const express = require("express");
const mongoose = require("mongoose");
const courseModel = require("../lib/course");
const teacherModel = require("../lib/teacher"); // Import teacher model
const connectToDataBase = require("../lib/mongodb");  
const createBaseRouter = require("./baseController");

const multer = require("multer");

const router = express.Router();

// Base CRUD routes for courses
const baseRouter = createBaseRouter(courseModel);
router.use("/courses", baseRouter); // All base routes for /courses will be prefixed here


// start multer setup

// Multer configuration for handling file uploads
const storage = multer.memoryStorage(); // Store the file in memory
const upload = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 }, // Limit file size to 4MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true); // Accept only image files
    } else {
      cb(new Error("Only image files are allowed"), false); // Reject non-image files
    }
  },
});

// End multer setup

router.get("/get-all-data-test", async (req, res) => {
  try {
    
    await connectToDataBase(); 
    let filter = {};   
    const courses = await courseModel
    .find(filter,"-image.data") // Exclude large image data
    .lean()
    .exec();
   
    res.status(200).json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching items" });
  }
});

router.delete('/courses/image-delete', async (req, res) => {
  try {
    
    await connectToDataBase(); 
      await courseModel.updateMany({}, { $unset: { image: "" } });
      res.status(200).json({ message: 'Images removed from all courses' });
  } catch (error) {
      res.status(500).json({ message: error.message });
  }
});


router.get("/courses-with-pagination", async (req, res) => {
  try {
    await connectToDataBase();

    // Pagination parameters (default: page 1, 10 items per page)
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    // Build the filter dynamically
    let filter = {};

    // Apply grade filter if selected
    console.log("grade : " +  req.query.grade);
    if (req.query.grade) {
      filter.grade = req.query.grade;
    }

    // Apply search filter (case-insensitive search by title)
    if (req.query.search) {
      filter.title = { $regex: req.query.search, $options: "i" }; // Case-insensitive search
    }

    // Fetch paginated courses with search & grade filtering
    // const courses = await courseModel
    //   .find(filter, "-image.data") // Exclude large image data
    //   .skip(skip)
    //   .limit(limit)
    //   .lean()
    //   .exec();
    const courses = await courseModel
       .find(filter) // Exclude large image data
       .skip(skip)
       .limit(limit)
       .lean()
       .exec();

    const totalCourses = await courseModel.countDocuments(filter);
    const hasMore = skip + limit < totalCourses; // Check if there are more pages

    res.status(200).json({ courses, page, hasMore });
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


router.get("/course-image/:id", async (req, res) => {
  try {
    await connectToDataBase();
    const course = await courseModel.findById(req.params.id).select("image").lean().exec();

    if (!course || !course.image || !course.image.data) {
      return res.status(404).json({ message: "Image not found" });
    }

    // Convert image data to Base64
    const base64Image = `data:${course.image.contentType};base64,${course.image.data.toString("base64")}`;

    res.status(200).json({ image: base64Image });
  } catch (error) {
    console.error("Error fetching course image:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/courses-with-images", async (req, res) => {
  try {
    await connectToDataBase();

    // Get pagination parameters (default page 1, limit 10)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const gradeFilter = req.query.grade ? { grade: req.query.grade } : {};

    // Fetch paginated courses
    const courses = await courseModel.find(gradeFilter).skip(skip).limit(limit).lean().exec();

    // Transform courses to include Base64-encoded images
    const transformedCourses = courses.map((course) => ({
      _id: course._id,
      title: course.title,
      description: course.description,
      grade: course.grade || "unknown",
      teacherId: course.teacherId,
      createdAt: course.createdAt,
      image: course.image?.data
        ? `data:${course.image.contentType};base64,${course.image.data.toString("base64")}`
        : null, // Encode image data in Base64
    }));

    res.status(200).json({ courses: transformedCourses, page, limit });
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});








// Custom route to fetch all courses with teacher data manually (no populate)
router.get("/courses/get-courseand-teachername", async (req, res) => {
  try {
    await connectToDataBase(); // Ensure DB connection

    // Fetch all courses
    const courses = await courseModel.find({}).exec();

    // For each course, fetch teacher details separately
    const coursesWithTeachers = await Promise.all(
      courses.map(async (course) => {
        // Fetch teacher by teacherId
        const teacher = await teacherModel.findById(course.teacherId).exec();

        // Attach teacher name to course data, or set as "Unknown Teacher"
        const teacherName = teacher ? teacher.name : "Unknown Teacher";

        // Return the course data along with the teacher's name
        return {
          ...course.toObject(), // Convert the Mongoose object to plain JS object
          teacherName: teacherName, // Add the teacher's name
        };
      })
    );

    //console.log("Courses with teacher data:", coursesWithTeachers); // Debugging log
    res.status(200).json(coursesWithTeachers); // Send courses with teacher names
  } catch (error) {
    console.error("Error fetching courses", error);
    res.status(500).json({ message: "Error fetching courses" });
  }
});


// Route to create a new course with an uploaded image
router.post("/newCourse", upload.single("image"), async (req, res) => {
  
  const { title, description, teacherId ,grade,imageUrl} = req.body;

  console.log("Course creation request body:", req.body);
  console.log("TeacherId received:", teacherId);
  console.log("TeacherId type:", typeof teacherId);

  // Validate incoming data
  if (!title || !teacherId || !imageUrl || !grade ) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    // Ensure the database connection
    await connectToDataBase();

    // Validate that teacherId is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(teacherId)) {
      console.error("Invalid teacherId format:", teacherId);
      return res.status(400).json({ message: "Invalid teacher ID format" });
    }

    // Create a new course with the uploaded image data
    const newCourse = await courseModel.create({
      title,
      description,
      teacherId,
      grade,
      imageUrl,
    });

    console.log("Course created successfully:", {
      _id: newCourse._id,
      title: newCourse.title,
      teacherId: newCourse.teacherId,
      teacherIdType: typeof newCourse.teacherId
    });

    // Respond with the created course
    res.status(201).json(newCourse);
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/courses/updateCourseById/:id", async (req, res) => {
  try {
    await connectToDataBase();

    const { title, description ,teacherId , grade, imageUrl} = req.body;
    // Find the course to update
    const course = await courseModel.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Update fields only if they are provided
    if (title) course.title = title;
    if (description) course.description = description;
    if (teacherId) course.teacherId = teacherId;
    if (grade) course.grade = grade;
    if (imageUrl) course.imageUrl = imageUrl;

   
    
    // Save the updated course
    const updatedCourse = await course.save();

    // Respond with the updated course, including the image in Base64 format
    res.status(200).json({
      _id: updatedCourse._id,
      title: updatedCourse.title,
      description: updatedCourse.description,
      teacherId: updatedCourse.teacherId,
      createdAt: updatedCourse.createdAt,
      imageUrl:updatedCourse.imageUrl,
    });
  } catch (error) {
    console.error("Error updating course:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// start teacher specific methods

// get courses with teacher Id asigned
router.get("/courses/getCourses/:teacherId", async (req, res) => {
  const { teacherId } = req.params; // Get teacherId from the URL parameter

  try {
    await connectToDataBase(); // Ensure DB connection

    console.log("Fetching courses for teacherId:", teacherId);
    console.log("TeacherId type:", typeof teacherId);
   
    const courses = await courseModel.find({ teacherId }).exec();
    console.log("Found courses:", courses.length);
    console.log("Sample course data:", courses[0] ? {
      _id: courses[0]._id,
      title: courses[0].title,
      teacherId: courses[0].teacherId,
      teacherIdType: typeof courses[0].teacherId
    } : "No courses found");
    

    // For each course, fetch teacher details separately
    const coursesWithTeachers = await Promise.all(
      courses.map(async (course) => {
        // Fetch teacher by teacherId
        console.log("Looking up teacher with ID:", course.teacherId);
        const teacher = await teacherModel.findById(course.teacherId).exec();
        console.log("Teacher lookup result:", teacher ? {
          _id: teacher._id,
          name: teacher.name,
          email: teacher.email
        } : "Teacher not found");

        // Attach teacher name to course data, or set as "Unknown Teacher"
        const teacherName = teacher ? teacher.name : "Unknown Teacher";

        // Return the course data along with the teacher's name
        return {
          ...course.toObject(), // Convert the Mongoose object to plain JS object
          teacherName: teacherName, // Add the teacher's name
        };
      })
    );

    res.status(200).json(coursesWithTeachers); // Send courses with teacher names
  } catch (error) {
    console.error("Error fetching courses", error);
    res.status(500).json({ message: "Error fetching courses" });
  }
});

// this is for the api for the dropdown menu for the teacher videos dashboard page
router.get("/courses/by-teacher/:teacherId", async (req, res) => {
  const { teacherId } = req.params;

  try {
    const courses = await courseModel.find({ teacherId });
    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching courses for teacher:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// End teacher specific methods

module.exports = router;
