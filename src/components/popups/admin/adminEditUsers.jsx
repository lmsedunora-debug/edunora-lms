"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUser, FaEnvelope, FaPhone, FaUserShield, FaLock, FaEdit } from "react-icons/fa";

const AdminEditUser = ({ show, handleClose, userData, id, fetchUsers }) => {
  // Initialize formData with empty values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    role: "", // Default to "student"
    password: "",
  });

  // Sync formData with userData when userData changes
  useEffect(() => {
    if (userData) {
       // alert(userData);
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        phoneNumber: userData.phoneNumber || "",
        role: userData.role || "",
        password: userData.password || "",
      });
    }
  }, [userData]); // Re-run whenever userData changes

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission to update user data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.put(`/api/users/updateById/${id}`, formData);
        fetchUsers(); // Fetch updated users list
        handleClose(); // Close the modal
      } catch (error) {
        console.error("Error updating user", error);
      }
    
    //updateUser(formData); // Pass updated data back to the parent
    //handleClose(); // Close the modal
  };
  const updateUser = async (formData) => {
 
      try {
        await axios.put(`/api/users/updateById/${id}`, formData);
       // fetchUsers(); // Refresh data after update
      } catch (error) {
        console.error("Error updating user", error);
      }
    };

  if (!show) return null; // Don't render if not visible

  return (
    <div className="bg-white rounded-lg">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
            <FaEdit className="w-4 h-4 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Edit User</h3>
        </div>
        <p className="text-sm text-gray-600">Update the user information below</p>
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
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter user's full name"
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
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter user's email address"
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
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter user's phone number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
            required
          />
        </div>

        {/* Role Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
            <FaUserShield className="w-4 h-4 text-purple-600" />
            <span>Role</span>
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 bg-white"
            required
          >
            <option value="">Select a role</option>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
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
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter new password (leave blank to keep current)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 py-3 px-6 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 focus:ring-2 focus:ring-gray-200 transition-all duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-3 px-6 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 focus:ring-4 focus:ring-purple-200 transform hover:scale-[1.02] transition-all duration-200"
          >
            <div className="flex items-center justify-center space-x-2">
              <FaEdit className="w-4 h-4" />
              <span>Update User</span>
            </div>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminEditUser;
