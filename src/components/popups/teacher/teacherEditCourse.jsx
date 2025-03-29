"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

const TeacherEditCourse = ({ show, handleClose, courseData, id, fetchCourses }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    teacherId: "",
    grade: "",
    imageUrl: ""
  });

  useEffect(() => {
    if (courseData) {
      setFormData({
        title: courseData.title || "",
        description: courseData.description || "",
        teacherId: courseData.teacherId || "",
        grade: courseData.grade || "",
        imageUrl: courseData.imageUrl || ""
      });
    }
  }, [courseData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/courses/updateCourseById/${id}`, formData);
      fetchCourses();
      handleClose();
    } catch (error) {
      console.error("Error updating course", error);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-xl font-bold mb-4">Edit Course</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium mb-1">Choose Grade</label>
            <select
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
              required
            >
              <option value="" disabled>Select a grade</option>
              <option value="middle_1">Middle 1</option>
              <option value="middle_2">Middle 2</option>
              <option value="middle_3">Middle 3</option>
              <option value="senior_1">Senior 1</option>
              <option value="senior_2">Senior 2</option>
              <option value="senior_3">Senior 3</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Enter image URL"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm"
              required
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="bg-gray-500 text-white px-4 py-2 rounded-md shadow-sm hover:bg-gray-600 mr-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-yellow-500 text-white px-4 py-2 rounded-md shadow-sm hover:bg-yellow-600"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherEditCourse;
