"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTimes, FaBook, FaUser, FaGraduationCap, FaImage, FaSave } from "react-icons/fa";

const AdminEditCourse = ({ show, handleClose, courseData, id, fetchCourses }) => {
  // Initialize formData with empty values
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    teacherId: "",
    grade: "",
    imageUrl: "",
  });

  const [teachers, setTeachers] = useState([]); // To store Teachers
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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

  // Sync formData with courseData when courseData changes
  useEffect(() => {
    if (courseData) {
      setFormData({
        title: courseData.title || "",
        description: courseData.description || "",
        teacherId: courseData.teacherId || "",
        grade: courseData.grade || "",
        imageUrl: courseData.imageUrl || "",
      });
    }
  }, [courseData]);

  // Handle form field changes
  const handleChange = (e) => {
    const { title, value } = e.target;
    setFormData((prev) => ({ ...prev, [title]: value }));
  };

  // Handle form submission to update user data
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("teacherId", formData.teacherId);
      formDataToSend.append("grade", formData.grade);
      formDataToSend.append("imageUrl", formData.imageUrl);

      await axios.put(`/api/courses/updateCourseById/${id}`, formDataToSend, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      fetchCourses(); // Fetch updated courses list
      handleClose(); // Close the modal
    } catch (error) {
      console.error("Error updating course", error);
      setErrorMessage(error.response?.data?.message || "Failed to update course");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null; // Don't render if not visible

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <FaEdit className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Edit Course</h2>
                <p className="text-purple-100 text-sm">Update course information and settings</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors duration-200"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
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
                title="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
                placeholder="Enter course title"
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
                title="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none"
                placeholder="Enter course description"
                required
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
                title="teacherId"
                value={formData.teacherId}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 bg-white"
                required
              >
                <option value="" disabled>
                  Select a Teacher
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
                title="grade"
                value={formData.grade}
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
                title="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
                placeholder="Enter image URL"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all duration-200 font-medium flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <FaSave className="w-4 h-4" />
                    <span>Update Course</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminEditCourse;
