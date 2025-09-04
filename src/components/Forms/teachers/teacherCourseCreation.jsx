"use client";

import React, { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useCookies } from 'react-cookie';
import { FaBook, FaGraduationCap, FaImage, FaFileAlt, FaSpinner } from "react-icons/fa";

const TeacherCourseCreation = ({ onClose, onCourseCreated }) => {
    const [cookies] = useCookies(['jwt']);
    const token = cookies.jwt;
    const decodedJwt = jwtDecode(token);
    const teacherId = decodedJwt.id;

    console.log("JWT decoded:", decodedJwt);
    console.log("Teacher ID extracted:", teacherId);
    console.log("Teacher ID type:", typeof teacherId);

    const [courseData, setCourseData] = useState({
        title: "",
        description: "",
        teacherId: teacherId,
        grade: "",
        imageUrl: ""
    });
    
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCourseData({ ...courseData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage("");

        console.log("Submitting course data:", courseData);
        console.log("TeacherId in courseData:", courseData.teacherId);

        try {
            const response = await axios.post("/api/newCourse", courseData);
            
            if (response.status === 201) {
                console.log("Course created successfully:", response.data);
                onCourseCreated(response.data);
                setCourseData({ title: "", description: "", teacherId: teacherId, grade: "", imageUrl: "" });
                onClose();
            } else {
                throw new Error("Course creation failed.");
            }
        } catch (error) {
            console.error("Course creation error:", error);
            setErrorMessage(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Field */}
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <FaBook className="w-4 h-4 text-purple-600" />
                    <span>Course Title</span>
                </label>
                <input
                    type="text"
                    name="title"
                    value={courseData.title}
                    onChange={handleChange}
                    placeholder="Enter an engaging course title..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 placeholder-gray-400"
                    required
                />
            </div>

            {/* Description Field */}
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <FaFileAlt className="w-4 h-4 text-purple-600" />
                    <span>Description</span>
                </label>
                <textarea
                    name="description"
                    value={courseData.description}
                    onChange={handleChange}
                    placeholder="Describe what this course covers and what students will learn..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 placeholder-gray-400 resize-none"
                    rows={4}
                />
            </div>

            {/* Grade Selection */}
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <FaGraduationCap className="w-4 h-4 text-purple-600" />
                    <span>Grade Level</span>
                </label>
                <select
                    name="grade"
                    value={courseData.grade}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 bg-white"
                    required
                >
                    <option value="" disabled>Select a grade level</option>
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
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <FaImage className="w-4 h-4 text-purple-600" />
                    <span>Course Cover Image URL</span>
                </label>
                <input
                    type="text"
                    name="imageUrl"
                    value={courseData.imageUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/course-image.jpg"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 placeholder-gray-400"
                    required
                />
                <p className="text-xs text-gray-500">Enter a URL for the course cover image</p>
            </div>

            {/* Error Message */}
            {errorMessage && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="text-red-600 text-sm">{errorMessage}</p>
                </div>
            )}

            {/* Submit Button */}
            <div className="flex space-x-4 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-200 font-medium"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                    {loading ? (
                        <>
                            <FaSpinner className="w-4 h-4 animate-spin" />
                            <span>Creating...</span>
                        </>
                    ) : (
                        <span>Create Course</span>
                    )}
                </button>
            </div>
        </form>
    );
};

export default TeacherCourseCreation;
