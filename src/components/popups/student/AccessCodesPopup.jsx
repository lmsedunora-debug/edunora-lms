'use client'

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { FaKey, FaTimes, FaCheck, FaExclamationTriangle } from "react-icons/fa";

export default function AccessCodesPopup({ videoId, isOpen, setIsModalOpen }) {
  const [accessCode, setAccessCode] = useState("");
  const [cookies] = useCookies(["jwt"]);
  const token = cookies.jwt;
  
  // Safe JWT decoding with error handling
  let decodedJwt = null;
  let studentId = null;
  
  try {
    if (token) {
      decodedJwt = jwtDecode(token);
      studentId = decodedJwt?.id;
    }
  } catch (error) {
    console.error('JWT decoding error:', error);
  }
  
  const router = useRouter();

  const [errorMassage, setErrorMassage] = useState("");

  if (!isOpen) return null; // Don't render the modal if it's not open

  const onClose = () => {
    setErrorMassage("");
    setAccessCode("");
    setIsModalOpen(false);
  };

  const onSubmit = async (accessCode) => {
    // Check if user is logged in
    if (!token || !studentId) {
      setErrorMassage("Please log in to use access codes.");
      return;
    }

    // Simple validation with specific error messages
    if (!videoId) {
      setErrorMassage("Video ID is missing. Please refresh the page.");
      return;
    }
    
    if (!accessCode || accessCode.trim() === '') {
      setErrorMassage("Please enter an access code.");
      return;
    }

    try {
      // Validate the access code
      const validationResponse = await axios.post("/api/accessCodes/validate", {
        videoId,
        code: accessCode,
        studentId,
      });

      if (validationResponse.data.isValid) {
        // Enroll the student in the course
        const enrollmentResponse = await axios.post("/api/enroll-student", {
          studentId,
          videosWatched: [
            {
              videoId,
              watchedAt: new Date().toISOString(),
            },
          ],
        });

        // Redirect the user to the video page
        router.push(`/student/video/${videoId}`);
      } else {
        setErrorMassage(validationResponse.data.message || "Access Code Denied");
      }
    } catch (error) {
      console.error("Error during access code validation or enrollment:", error);
      console.error("Error response:", error.response?.data);
      console.error("Error status:", error.response?.status);
      
      if (error.response?.status === 400) {
        setErrorMassage(error.response.data?.message || "Invalid request. Please check your access code.");
      } else if (error.response?.status === 401) {
        setErrorMassage("Authentication failed. Please log in again.");
      } else if (error.response?.status === 404) {
        setErrorMassage("Access code not found. Please check your code.");
      } else if (error.response?.status === 500) {
        setErrorMassage("Server error. Please try again later.");
      } else {
        setErrorMassage(error.response?.data?.message || "Access Code Denied. Please try again.");
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <FaKey className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Access Code</h2>
                <p className="text-purple-100 text-sm">Enter your code to unlock content</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Input Field */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">
              Access Code
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaKey className="w-4 h-4 text-purple-500" />
              </div>
              <input
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Enter your access code"
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200 text-lg font-mono"
                onKeyPress={(e) => e.key === 'Enter' && onSubmit(accessCode)}
              />
            </div>
          </div>

          {/* Error Message */}
          {errorMassage && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start space-x-3">
                <FaExclamationTriangle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-red-800 text-sm font-medium">{errorMassage}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-medium flex items-center justify-center space-x-2"
            >
              <FaTimes className="w-4 h-4" />
              <span>Cancel</span>
            </button>
            <button
              onClick={() => onSubmit(accessCode)}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <FaCheck className="w-4 h-4" />
              <span>Unlock</span>
            </button>
          </div>

          {/* Help Text */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              Need help? Contact support for assistance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
