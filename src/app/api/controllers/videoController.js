const express = require("express");
const videoModel = require("../lib/video");
const CourseModel = require("../lib/course");
const AccessCodeModel = require("../lib/accessCode"); 
const createBaseRouter = require("./baseController");
const connectToDataBase  = require("../lib/mongodb");
const mongoose = require('mongoose');
const { generateAccessCodes } = require('../services/accessCodes');

const multer = require("multer");

const router = express.Router();

// Base CRUD routes
const baseRouter = createBaseRouter(videoModel);
router.use("/videos", baseRouter);


// router.get('/videos/course/:courseId', async (req, res) => {
//   try {
//     await connectToDataBase(); // Ensure DB connection
//     const { courseId } = req.params; // Extract courseId from the URL

//     if (!mongoose.Types.ObjectId.isValid(courseId)) {
//       return res.status(400).json({ message: "Invalid courseId format" });
//     }

//     // Fetch videos related to the course
//     const videos = await videoModel.find({ courseId }).exec();

//     // Fetch the course and populate the teacher
//     const course = await CourseModel.findById(courseId).populate("teacherId").exec();
//     if (!course) {
//       return res.status(404).json({ message: "Course not found." });
//     }

//     // Prepare the course response with the Base64-encoded image
//     const imageExists = course.image && course.image.data && course.image.contentType;
//     const courseWithImage = {
//       _id: course._id,
//       title: course.title,
//       description: course.description,
//       teacherId: course.teacherId,
//       createdAt: course.createdAt,
//       image: imageExists
//         ? `data:${course.image.contentType};base64,${course.image.data.toString("base64")}`
//         : null, // If no image, send null
//     };

//     const videosWithImages = videos.map((video) => {
//       const videoImageExists = video.image && video.image.data && video.image.contentType;
//       return {
//         _id: video._id,
//         title: video.title,
//         description: video.description,
//         youtubeLink: video.youtubeLink,
//         createdAt: video.createdAt,
//         image: videoImageExists
//           ? `data:${video.image.contentType};base64,${video.image.data.toString("base64")}`
//           : null, // If no image, send null
//       };
//     });

//     res.status(200).json({
//       Course: courseWithImage, // Include course with image
//       videos: videosWithImages, // Include videos related to this course
//       Teacher: course.teacherId, // Send only the teacher details
//     });
//   } catch (error) {
//     console.error('Error fetching videos:', error);
//     res.status(500).json({ message: 'Error fetching videos.' });
//   }
// });


//    debuginnggggg

// router.get("/videos/get-all-data-test-videos", async (req, res) => {
//   try {
    
//     await connectToDataBase(); 
//     let filter = {};   
//     const videos = await videoModel
//     .find(filter,"-image.data") // Exclude large image data
//     .lean()
//     .exec(); 
   
//     res.status(200).json(videos);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error fetching items" });
//   }
// });

// router.delete('/videos/image-delete', async (req, res) => {
//   try {
    
//     await connectToDataBase(); 
//       await videoModel.updateMany({}, { $unset: { image: "" } });
//       res.status(200).json({ message: 'Images removed from all videos' });
//   } catch (error) {
//       res.status(500).json({ message: error.message });
//   }
// });

//    debuginnggggg


router.get('/videos/course/:courseId', async (req, res) => {
  try {
    await connectToDataBase();
    const { courseId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: "Invalid courseId format" });
    }

    // Fetch videos related to the course (paginated, exclude images)
    // const videos = await videoModel.find({ courseId }, "-image.data")
    //   .skip(skip)
    //   .limit(limit)
    //   .lean()
    //   .exec();
    const videos = await videoModel.find({ courseId },)
       .skip(skip)
       .limit(limit)
       .lean()
       .exec();

    // Fetch the course and populate the teacher (exclude image data)
    const course = await CourseModel.findById(courseId).populate("teacherId").select("-image.data").lean().exec();
    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    // Get total videos count
    const totalVideos = await videoModel.countDocuments({ courseId });
    const hasMore = skip + limit < totalVideos;

    // Modify course object to include an image URL (fetch separately)
    // const courseWithImage = {
    //   ...course,
    //   image: `/api/course-image/${course._id}` // Separate API for image
    // };

    // Modify videos list to include image URLs (fetch separately)
    const videosWithImages = videos.map((video) => ({
      ...video,
      image: `/api/video-image/${video._id}`
    }));

    res.status(200).json({
      Course: course, // Course with image API URL
      videos: videosWithImages, // Videos with image API URLs
      Teacher: course.teacherId,
      page,
      hasMore
    });
  } catch (error) {
    console.error('Error fetching videos:', error);
    res.status(500).json({ message: 'Error fetching videos.' });
  }
});

router.get("/course-image/:id", async (req, res) => {
  try {
    await connectToDataBase();
    const course = await CourseModel.findById(req.params.id).select("image").lean().exec();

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


router.get("/video-image/:id", async (req, res) => {
  try {
    await connectToDataBase();
    const video = await videoModel.findById(req.params.id).select("image").lean().exec();

    if (!video || !video.image || !video.image.data) {
      return res.status(404).json({ message: "Image not found" });
    }

    // Convert image data to Base64
    const base64Image = `data:${video.image.contentType};base64,${video.image.data.toString("base64")}`;

    res.status(200).json({ image: base64Image });
  } catch (error) {
    console.error("Error fetching video image:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});



//module.exports = router;


// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 }, // Limit file size to 4MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true); // Accept only image files
    } else {
      cb(new Error("Only image files are allowed"), false);
    }
  },
});

// Route to get all videos with course name populated Admin Dashboard
router.get("/videos/videos-with-course-name", async (req, res) => {
  try {
    await connectToDataBase();

    // Fetch all videos and populate course name
    const videos = await videoModel
      .find({})
      .populate("courseId", "title") // Populate the `title` field of the associated course
      .exec();

    // Transform response to include Base64-encoded images and courseId
    const transformedVideos = videos.map((video) => {
      return {
        _id: video._id,
        title: video.title,
        description: video.description,
        courseId: video.courseId?._id || null, // Include `courseId`
        courseName: video.courseId?.title || "Unknown Course", // Course name from `populate`
        youtubeLink: video.youtubeLink,
        createdAt: video.createdAt,
        imageUrl: video.imageUrl,
        isSegmented: video.isSegmented || false, // Include isSegmented field
        segments: video.segments || [], // Include segments array
      };
    });

    res.status(200).json(transformedVideos);
  } catch (error) {
    console.error("Error fetching videos:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Fetch single video details with course name
router.get('/vidoes/video/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await connectToDataBase();
    const video = await videoModel.findById(id).populate('courseId', "title");
    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }
    res.status(200).json(video);
  } catch (error) {
    console.error('Error fetching video:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to create a new video with an uploaded image
router.post("/newVideo", async (req, res) => {
  const { title, description, courseId, youtubeLink, accessCodeCount, imageUrl, isSegmented, segments } = req.body;

  // Validate incoming data
  if (!title || !courseId || !imageUrl) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  // For segmented videos, validate segments
  if (isSegmented && (!segments || segments.length === 0)) {
    return res.status(400).json({ message: "Segmented videos must have at least one segment" });
  }

  // For non-segmented videos, validate youtubeLink
  if (!isSegmented && !youtubeLink) {
    return res.status(400).json({ message: "Non-segmented videos must have a youtubeLink" });
  }

  try {
    await connectToDataBase();

    // Step 1: Create and save the video
    const videoData = {
      title,
      description,
      courseId,
      imageUrl,
      isSegmented: isSegmented || false,
    };

    // Add youtubeLink for non-segmented videos
    if (!isSegmented) {
      videoData.youtubeLink = youtubeLink;
    }

    // Add segments for segmented videos
    if (isSegmented && segments) {
      videoData.segments = segments.map((segment, index) => ({
        ...segment,
        order: segment.order || index + 1
      }));
    }

    const newVideo = new videoModel(videoData);
    const savedVideo = await newVideo.save();

    // Step 2: Generate access codes for the video
    const accessCodes = await generateAccessCodes(savedVideo._id, accessCodeCount || 10);

    // Respond with the video and generated access codes
    res.status(201).json({
      video: {
        _id: savedVideo._id,
        title: savedVideo.title,
        description: savedVideo.description,
        courseId: savedVideo.courseId,
        youtubeLink: savedVideo.youtubeLink,
        isSegmented: savedVideo.isSegmented,
        segments: savedVideo.segments,
        createdAt: savedVideo.createdAt,
        imageUrl: savedVideo.imageUrl,
      },
      accessCodes: accessCodes,
    });
  } catch (error) {
    console.error("Error creating video:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// Route to update an existing video by ID, including replacing the image
router.put("/videos/updateVideoById/:id", async (req, res) => {
  try {
    await connectToDataBase();

    const { title, description, courseId, youtubeLink, numberOfCodes, imageUrl, isSegmented, segments } = req.body;

    // Step 1: Find the video to update
    const video = await videoModel.findById(req.params.id);
    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    // Step 2: Update video fields only if they are provided
    if (title) video.title = title;
    if (description) video.description = description;
    if (courseId) video.courseId = courseId;
    if (imageUrl) video.imageUrl = imageUrl;
    if (typeof isSegmented === 'boolean') video.isSegmented = isSegmented;

    // Handle youtubeLink and segments based on video type
    if (isSegmented) {
      // Parse segments if it's a JSON string (from FormData)
      let parsedSegments = segments;
      if (typeof segments === 'string') {
        try {
          parsedSegments = JSON.parse(segments);
        } catch (parseError) {
          console.error("Error parsing segments JSON:", parseError);
          return res.status(400).json({ message: "Invalid segments data format" });
        }
      }
      
      if (parsedSegments && Array.isArray(parsedSegments) && parsedSegments.length > 0) {
        video.segments = parsedSegments.map((segment, index) => ({
          ...segment,
          order: segment.order || index + 1
        }));
      } else {
        return res.status(400).json({ message: "Segmented videos must have at least one segment" });
      }
      // Clear youtubeLink for segmented videos
      video.youtubeLink = undefined;
    } else {
      if (youtubeLink) video.youtubeLink = youtubeLink;
      // Clear segments for non-segmented videos
      video.segments = undefined;
    }

    const updatedVideo = await video.save();

    // Step 3: Optionally generate new access codes if requested
    if (numberOfCodes) {
      await generateAccessCodes(updatedVideo._id, numberOfCodes);
    }

    // Respond with the updated video
    res.status(200).json({
      video: {
        _id: updatedVideo._id,
        title: updatedVideo.title,
        description: updatedVideo.description,
        courseId: updatedVideo.courseId,
        youtubeLink: updatedVideo.youtubeLink,
        isSegmented: updatedVideo.isSegmented,
        segments: updatedVideo.segments,
        createdAt: updatedVideo.createdAt,
        imageUrl: updatedVideo.imageUrl,
      },
    });
  } catch (error) {
    console.error("Error updating video:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
});

// Route to delete a video and its corresponding access code
router.delete("/videos/deleteVideoById/:id", async (req, res) => {
  try {
    await connectToDataBase();

    const { id: videoId } = req.params;

    // Validate video ID
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
      return res.status(400).json({ message: "Invalid video ID format" });
    }

    // Step 1: Find and delete the video
    const deletedVideo = await videoModel.findByIdAndDelete(videoId).exec();
    if (!deletedVideo) {
      return res.status(404).json({ message: "Video not found" });
    }

    // Step 2: Find and delete the access code associated with the video
    //const deletedAccessCode = await AccessCodeModel.findOneAndDelete({ videoId });
    const accessCodeToDelete = await AccessCodeModel.findOne({ videoId }).exec();
    if (accessCodeToDelete) {
      await AccessCodeModel.findByIdAndDelete(accessCodeToDelete._id).exec(); // Pass only the ID as a string
    } else {
      console.log("No access codes found!");
    }

    res.status(200).json({
      message: "Video and corresponding access code deleted successfully",
      deletedVideo,
      accessCodeToDelete,
    });
  } catch (error) {
    console.error("Error deleting video and access code:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// start for teacher dashboard

// get videos for a specific teacher Id 
router.get("/videos/videos-by-teacher/:teacherId", async (req, res) => {
  const { teacherId } = req.params; // Get the teacher ID from the route parameter

  try {
    await connectToDataBase(); // Ensure database connection

    // Find courses assigned to the teacher
    const courses = await CourseModel.find({ teacherId }).exec();

    if (!courses || courses.length === 0) {
      return res.status(404).json({ message: "No courses found for this teacher." });
    }

    // Extract course IDs
    const courseIds = courses.map((course) => course._id);

    // Find videos assigned to these courses
    const videos = await videoModel
      .find({ courseId: { $in: courseIds } }) // Match videos with course IDs
      .populate("courseId", "title") // Populate the course title
      .exec();

    // Transform response to include Base64-encoded images and course details
    const transformedVideos = videos.map((video) => {
      const imageExists = video.image && video.image.data && video.image.contentType;
      return {
        _id: video._id,
        title: video.title,
        description: video.description,
        courseId: video.courseId?._id || null, // Include course ID
        courseName: video.courseId?.title || "Unknown Course", // Course name from `populate`
        youtubeLink: video.youtubeLink,
        imageUrl: video.imageUrl, // Include imageUrl field
        isSegmented: video.isSegmented || false, // Include isSegmented field
        segments: video.segments || [], // Include segments array
        createdAt: video.createdAt,
        image: imageExists
          ? `data:${video.image.contentType};base64,${video.image.data.toString("base64")}`
          : null, // If no image, send null
      };
    });

    res.status(200).json(transformedVideos);
  } catch (error) {
    console.error("Error fetching videos:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// End for teacher dashboard



module.exports = router;
