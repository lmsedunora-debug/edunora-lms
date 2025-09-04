import React, { useState } from "react";
import axios from "axios";
import { useEffect } from 'react';
import { FaGraduationCap, FaUser, FaEnvelope, FaLock, FaPhone, FaUserFriends } from "react-icons/fa";

const StudentRegistrationForm = ({ onSubmit }) => {
  const [studentData, setStudentData] = useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    parentContact: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudentData({ ...studentData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/auth/register", {
        ...studentData,
        role: "student"
      });
      setSuccessMessage("Student registered successfully!");
      setStudentData({
        name: "",
        email: "",
        password: "",
        phoneNumber: "",
        parentContact: "",
      });
      onSubmit(studentData); 
    } catch (error) {
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="bg-white rounded-lg">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
            <FaGraduationCap className="w-4 h-4 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Student Registration</h3>
        </div>
        <p className="text-sm text-gray-600">Fill in the details below to register a new student</p>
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
            value={studentData.name}
            onChange={handleChange}
            placeholder="Enter student's full name"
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
            value={studentData.email}
            onChange={handleChange}
            placeholder="Enter student's email address"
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
            value={studentData.password}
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
            value={studentData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter student's phone number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
          />
        </div>

        {/* Parent Contact Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaUserFriends className="w-4 h-4 text-purple-600" />
            <span>Parent's Contact</span>
          </label>
          <input
            type="text"
            name="parentContact"
            value={studentData.parentContact}
            onChange={handleChange}
            placeholder="Enter parent's contact information"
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
              : "bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 focus:ring-4 focus:ring-purple-200 transform hover:scale-[1.02]"
          }`}
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Registering Student...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <FaGraduationCap className="w-4 h-4" />
              <span>Register Student</span>
            </div>
          )}
        </button>
      </form>
    </div>
  );
};

export default StudentRegistrationForm;
