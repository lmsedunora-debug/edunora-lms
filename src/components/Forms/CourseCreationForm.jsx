"use client"

import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaPlus, FaBook, FaUser, FaGraduationCap, FaImage, FaTimes } from "react-icons/fa";

const CourseCreationForm = ({ onClose, onCourseCreated }) => {
  const [courseData, setCourseData] = useState({
    title: "",
    description: "",
    teacherId: "",
    grade: "",
    imageUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [file, setFile] = useState(null);
  const [teachers, setTeachers] = useState([]); // To store Teachers

  // Fetch teachers for the dropdown on component mount
  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await axios.get(`/api/teachers`);
        if (response.status === 200) {
          setTeachers(response.data);
        } else {
          throw new Error("Failed to fetch teachers");
        }
      } catch (error) {
        setErrorMessage(error.response?.data?.message || error.message);
      }
    };

    fetchTeachers();
  }, []);

  // Handle input changes for course details
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourseData({ ...courseData, [name]: value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.size <= 4 * 1024 * 1024) {
      setFile(selectedFile);
    } else {
      alert("File size must be less than 4MB.");
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // Send course data to the backend including the image URL
      const formData = new FormData();
      formData.append("title", courseData.title);
      formData.append("description", courseData.description);
      formData.append("teacherId", courseData.teacherId);
      formData.append("grade", courseData.grade);
      formData.append("imageUrl", courseData.imageUrl);

      // Send POST request to backend
      const response = await axios.post("/api/newCourse", formData, {
        headers: {
          "Content-Type": "multipart/form-data", // Ensure correct headers for file uploads
        },
      });

      if (response.status === 201) {
        onCourseCreated(response.data); // Notify parent of the new course
        setCourseData({ title: "", description: "", teacherId: "", grade: "", imageUrl: "" });
        setFile(null); // Reset image URL after creation
        onClose(); // Close the modal or form
      } else {
        throw new Error("Course creation failed.");
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaPlus className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Create New Course</h2>
        <p className="text-gray-600">Fill in the details below to create a new course</p>
      </div>

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-red-800 text-sm">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <FaBook className="w-4 h-4 text-purple-600" />
            <span>Course Title</span>
          </label>
          <input
            type="text"
            name="title"
            value={courseData.title}
            onChange={handleChange}
            placeholder="Enter course title"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
            required
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <FaBook className="w-4 h-4 text-purple-600" />
            <span>Description</span>
          </label>
          <textarea
            name="description"
            value={courseData.description}
            onChange={handleChange}
            placeholder="Enter course description"
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none"
          />
        </div>

        {/* Teacher Selection */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <FaUser className="w-4 h-4 text-purple-600" />
            <span>Assign Teacher</span>
          </label>
          <select
            name="teacherId"
            value={courseData.teacherId}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 bg-white"
            required
          >
            <option value="" disabled>
              Select a teacher
            </option>
            {teachers.map((teacher) => (
              <option key={teacher._id} value={teacher._id}>
                {teacher.email}
              </option>
            ))}
          </select>
        </div>

        {/* Grade Selection */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <FaGraduationCap className="w-4 h-4 text-purple-600" />
            <span>Grade Level</span>
          </label>
          <select
            name="grade"
            value={courseData.grade}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 bg-white"
            required
          >
            <option value="" disabled>
              Select a grade
            </option>
            <option value="middle_1">Middle 1</option>
            <option value="middle_2">Middle 2</option>
            <option value="middle_3">Middle 3</option>
            <option value="senior_1">Senior 1</option>
            <option value="senior_2">Senior 2</option>
            <option value="senior_3">Senior 3</option>
          </select>
        </div>

        {/* Image URL */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <FaImage className="w-4 h-4 text-purple-600" />
            <span>Course Image</span>
          </label>
          <input
            type="text"
            name="imageUrl"
            value={courseData.imageUrl}
            onChange={handleChange}
            placeholder="Enter course image URL"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
            loading
              ? "bg-purple-400 cursor-not-allowed text-white"
              : "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Creating Course...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <FaPlus className="w-4 h-4" />
              <span>Create Course</span>
            </div>
          )}
        </button>
      </form>
    </div>
  );
};

export default CourseCreationForm;
