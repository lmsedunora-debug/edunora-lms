import React, { useState } from "react";
import axios from "axios";
import { useEffect } from 'react';
import { FaGraduationCap, FaUser, FaEnvelope, FaPhone, FaBook } from "react-icons/fa";

const AdminQrStduentRegistrationForm = ({ onSubmit , onClose }) => {
  const [adminData, setadminData] = useState({
    name: "",
    email: "",
    parentContact: "",
    grade: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setadminData({ ...adminData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/qrStudent/registerQrStudent", {
        ...adminData,
      });
      setSuccessMessage("Student registered successfully!");
      setadminData({
        name: "",
        email: "",
        parentContact: "",
        grade: "",
      });
    } catch (error) {
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="bg-white rounded-lg">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
            <FaGraduationCap className="w-4 h-4 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Student Enrollment</h3>
        </div>
        <p className="text-sm text-gray-600">Register a new student for mobile access and QR code generation</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaUser className="w-4 h-4 text-purple-600" />
            <span>Student Name</span>
          </label>
          <input
            type="text"
            name="name"
            value={adminData.name}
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
            value={adminData.email}
            onChange={handleChange}
            placeholder="Enter student's email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
            required
          />
        </div>

        {/* Parent Contact Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaPhone className="w-4 h-4 text-purple-600" />
            <span>Parent Contact</span>
          </label>
          <input
            type="text"
            name="parentContact"
            value={adminData.parentContact}
            onChange={handleChange}
            placeholder="Enter parent's contact information"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
            required
          />
        </div>
        
        {/* Grade Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaBook className="w-4 h-4 text-purple-600" />
            <span>Student Grade</span>
          </label>
          <input
            type="text"
            name="grade"
            value={adminData.grade}
            onChange={handleChange}
            placeholder="Enter student's grade level"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
            required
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

export default AdminQrStduentRegistrationForm;
