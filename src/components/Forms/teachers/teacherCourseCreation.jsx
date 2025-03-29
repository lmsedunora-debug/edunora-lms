"use client";

import React, { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useCookies } from 'react-cookie';

const TeacherCourseCreation = ({ onClose, onCourseCreated }) => {
    const [cookies] = useCookies(['jwt']);
    const token = cookies.jwt;
    const decodedJwt = jwtDecode(token);
    const teacherId = decodedJwt.id;

    const [courseData, setCourseData] = useState({
        title: "",
        description: "",
        teacherId: teacherId,
        grade: "",
        imageUrl: ""
    });
    
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    // Handle input changes for course details
    const handleChange = (e) => {
        const { name, value } = e.target;
        setCourseData({ ...courseData, [name]: value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage("");

        try {
            const response = await axios.post("/api/newCourse", courseData);
            
            if (response.status === 201) {
                onCourseCreated(response.data);
                setCourseData({ title: "", description: "", teacherId: teacherId, grade: "", imageUrl: "" });
                onClose();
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
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-gray-600 font-medium mb-1">Title</label>
                <input
                    type="text"
                    name="title"
                    value={courseData.title}
                    onChange={handleChange}
                    placeholder="Enter course title"
                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
                    required
                />
            </div>

            <div>
                <label className="block text-gray-600 font-medium mb-1">Description</label>
                <textarea
                    name="description"
                    value={courseData.description}
                    onChange={handleChange}
                    placeholder="Enter course description"
                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
                    rows={3}
                />
            </div>

            <div>
                <label className="block text-gray-600 font-medium mb-1">Choose Grade</label>
                <select
                    name="grade"
                    value={courseData.grade}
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

            <div>
                <label className="block text-gray-600 font-medium mb-1">Image URL</label>
                <input
                    type="text"
                    name="imageUrl"
                    value={courseData.imageUrl}
                    onChange={handleChange}
                    placeholder="Enter image URL"
                    className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
                    required
                />
            </div>

            {errorMessage && <p className="text-red-500">{errorMessage}</p>}

            <button
                type="submit"
                className={`w-full px-4 py-2 rounded-lg ${
                    loading ? "bg-gray-400 cursor-not-allowed" : "text-black-700 hover:text-white border border-yellow-500 hover:bg-yellow-500"
                }`}
                disabled={loading}
            >
                {loading ? "Creating Course..." : "Create Course"}
            </button>
        </form>
    );
};

export default TeacherCourseCreation;
