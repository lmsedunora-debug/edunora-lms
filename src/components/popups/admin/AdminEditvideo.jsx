"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation'

const AdminEditVideo = ({ show, handleClose, videoData, id, fetchVideos }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    courseId: "",
    youtubeLink: "",
    imageUrl:"",
  });
  const [numberOfCodes, setNumberOfCodes] = useState(""); // To store the new uploaded image
  const [courses, setCourses] = useState([]); // 
   
  const router = useRouter() ;
  
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(`/api/courses`);
        if (response.status === 200) {
          setCourses(response.data); // Update courses state
        } else {
          throw new Error("Failed to fetch courses");
        }
      } catch (error) {
        setErrorMessage(error.response?.data?.message || error.message);
      }
    };

    fetchCourses();
  }, []);


  // Sync formData with videoData when videoData changes
  useEffect(() => {
    if (videoData) {
      setFormData({
        title: videoData.title || "",
        description: videoData.description || "",
        courseId: videoData.courseId || "",
        youtubeLink: videoData.youtubeLink || "",
        imageUrl:videoData.imageUrl || "",
      });
      setNumberOfCodes("");

    }
  }, [videoData]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target; // Correctly use `name`
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleDetailsPage = () => {
    router.push(`/admin/video/${id}`);
  };
  

  // Handle form submission to update video data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("courseId", formData.courseId);
      formDataToSend.append("youtubeLink", formData.youtubeLink);
      formDataToSend.append("numberOfCodes", numberOfCodes); // Append numberOfCodes
      formDataToSend.append("imageUrl", formData.imageUrl);
      

      await axios.put(`/api/videos/updateVideoById/${id}`, formDataToSend, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      fetchVideos(); // Fetch updated videos list
      handleClose(); // Close the modal
    } catch (error) {
      console.error("Error updating video", error);
    }
  };

    // Handle numberOfCodes change
    const handleCodesChange = (e) => {
      const value = e.target.value;
      setNumberOfCodes(value); 
    };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
  <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-4xl p-8">
    <h2 className="text-2xl font-bold mb-6 text-center">Edit Video</h2>
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-yellow-500 sm:text-sm"
            required
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            rows={3}
            required
          />
        </div>

          {/* Course Name Dropdown */}
          <div>
              <label className="block text-sm font-medium text-gray-700">Course Name</label>
              <select
            name="courseId"
            value={formData.courseId}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
             >
            <option value="" disabled>
             Select a course
            </option>
          {courses.map((course) => (
           <option key={course._id} value={course._id}>
            {course.title}
            </option>
            ))}
            </select>
            </div>

        {/* YouTube Link */}
        <div>
          <label className="block text-sm font-medium text-gray-700">YouTube Link</label>
          <input
            type="url"
            name="youtubeLink"
            value={formData.youtubeLink}
            onChange={handleChange}
            placeholder="Enter YouTube video link"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
        </div>

        {/* Access Codes */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Generate More Access Codes</label>
          <input
            type="number"
            name="numberOfCodes"
            value={numberOfCodes}
            onChange={handleCodesChange}
            placeholder="Enter number of access codes"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          <button
          type="button"
          onClick={handleDetailsPage}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-md shadow-sm hover:bg-yellow-500"
        > see All Video Details </button>
        </div>
        {/* See All details Button */}
        
        {/* Image Section */}
         {/* image url */}
         
        <div>
          <label className="block text-sm font-medium text-gray-700">image Url</label>
          <input
            type="url"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Enter YouTube video link"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
          
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button
          type="button"
          onClick={handleClose}
          className="bg-gray-500 text-white px-6 py-2 rounded-md shadow-sm hover:bg-gray-600 mr-2"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-md shadow-sm hover:bg-yellow-500"
        >
          Update
        </button>
      </div>
    </form>
  </div>
</div>

  );
};

export default AdminEditVideo;
