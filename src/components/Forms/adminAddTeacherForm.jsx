import React, { useState } from "react";
import axios from "axios";
import { useEffect } from 'react';
import { FaUserTie, FaUser, FaEnvelope, FaLock, FaPhone, FaBook } from "react-icons/fa";

const TeacherRegistrationForm = ({ onSubmit }) => {
  const [teachersData, setTeachersData] = useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    subjects: "",
    role:"teacher"
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeachersData({ ...teachersData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/auth/register", {
        ...teachersData,
        role: "teacher"
      });
      setSuccessMessage("Teacher registered successfully!");
      setTeachersData({
        name: "",
        email: "",
        password: "",
        phoneNumber: "",
        subjects: "",
      });
      onSubmit(teachersData); 
    } catch (error) {
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="bg-white rounded-lg">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
            <FaUserTie className="w-4 h-4 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Teacher Registration</h3>
        </div>
        <p className="text-sm text-gray-600">Fill in the details below to register a new teacher</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaUser className="w-4 h-4 text-purple-600" />
            <span>Full Name</span>
          </label>
          <input
            type="text"
            name="name"
            value={teachersData.name}
            onChange={handleChange}
            placeholder="Enter teacher's full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
            required
          />
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaEnvelope className="w-4 h-4 text-purple-600" />
            <span>Email Address</span>
          </label>
          <input
            type="email"
            name="email"
            value={teachersData.email}
            onChange={handleChange}
            placeholder="Enter teacher's email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
            required
          />
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaLock className="w-4 h-4 text-purple-600" />
            <span>Password</span>
          </label>
          <input
            type="password"
            name="password"
            value={teachersData.password}
            onChange={handleChange}
            placeholder="Enter a secure password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
            required
          />
        </div>

        {/* Phone Number Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaPhone className="w-4 h-4 text-purple-600" />
            <span>Phone Number</span>
          </label>
          <input
            type="text"
            name="phoneNumber"
            value={teachersData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter teacher's phone number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
          />
        </div>

        {/* Subjects Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaBook className="w-4 h-4 text-purple-600" />
            <span>Subjects</span>
          </label>
          <input
            type="text"
            name="subjects"
            value={teachersData.subjects}
            onChange={handleChange}
            placeholder="Enter subjects (e.g., Math, Science, English)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
          />
        </div>

        {/* Error and Success Messages */}
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 text-sm font-bold">!</span>
              </div>
              <p className="text-red-700 text-sm">{errorMessage}</p>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-sm font-bold">✓</span>
              </div>
              <p className="text-green-700 text-sm">{successMessage}</p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            loading 
              ? "bg-gray-400 text-gray-600 cursor-not-allowed" 
              : "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 focus:ring-4 focus:ring-blue-200 transform hover:scale-[1.02]"
          }`}
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Registering Teacher...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <FaUserTie className="w-4 h-4" />
              <span>Register Teacher</span>
            </div>
          )}
        </button>
      </form>
    </div>
  );
};

export default TeacherRegistrationForm;
