"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { FaYoutube, FaImage, FaBook, FaFileAlt, FaSpinner, FaEye, FaTimes, FaPlus, FaTrash, FaVideo } from "react-icons/fa";

const TeacherEditVideo = ({ show, handleClose, videoData, id, fetchVideos, teacherId }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    courseId: "",
    youtubeLink: "",
    imageUrl: "",
    isSegmented: false,
    segments: []
  });
  const [numberOfCodes, setNumberOfCodes] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();
  
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(`/api/courses/by-teacher/${teacherId}`);
        if (response.status === 200) {
          setCourses(response.data);
        } else {
          throw new Error("Failed to fetch courses");
        }
      } catch (error) {
        setErrorMessage(error.response?.data?.message || error.message);
      }
    };
    fetchCourses();
  }, [teacherId]);

  useEffect(() => {
    if (videoData) {
      setFormData({
        title: videoData.title || "",
        description: videoData.description || "",
        courseId: videoData.courseId || "",
        youtubeLink: videoData.youtubeLink || "",
        imageUrl: videoData.imageUrl || videoData.image || "",
        isSegmented: videoData.isSegmented || false,
        segments: videoData.segments || []
      });
      setNumberOfCodes("");
    }
  }, [videoData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  // Handle segment changes
  const handleSegmentChange = (index, field, value) => {
    const updatedSegments = [...formData.segments];
    updatedSegments[index] = { ...updatedSegments[index], [field]: value };
    setFormData({ ...formData, segments: updatedSegments });
  };

  // Add new segment
  const addSegment = () => {
    setFormData({
      ...formData,
      segments: [...formData.segments, { name: "", url: "", duration: "", order: formData.segments.length + 1 }]
    });
  };

  // Remove segment
  const removeSegment = (index) => {
    const updatedSegments = formData.segments.filter((_, i) => i !== index);
    // Reorder segments
    const reorderedSegments = updatedSegments.map((segment, i) => ({
      ...segment,
      order: i + 1
    }));
    setFormData({ ...formData, segments: reorderedSegments });
  };

  const handleDetailsPage = () => {
    router.push(`/teacher/video/${id}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    
    try {
      // Validate segments if video is segmented
      if (formData.isSegmented && formData.segments.length === 0) {
        throw new Error("Segmented videos must have at least one segment");
      }

      // Validate segment data
      if (formData.isSegmented) {
        for (let i = 0; i < formData.segments.length; i++) {
          const segment = formData.segments[i];
          if (!segment.name || !segment.url) {
            throw new Error(`Segment ${i + 1} must have both name and URL`);
          }
        }
      }

      // Prepare request data
      const requestData = {
        title: formData.title,
        description: formData.description,
        courseId: formData.courseId,
        imageUrl: formData.imageUrl,
        isSegmented: formData.isSegmented,
        numberOfCodes: numberOfCodes
      };

      // Add youtubeLink for non-segmented videos
      if (!formData.isSegmented) {
        requestData.youtubeLink = formData.youtubeLink;
      }

      // Add segments for segmented videos
      if (formData.isSegmented) {
        requestData.segments = formData.segments.map(segment => ({
          ...segment,
          duration: segment.duration ? parseInt(segment.duration) : undefined
        }));
      }

      await axios.put(`/api/videos/updateVideoById/${id}`, requestData);
      fetchVideos();
      handleClose();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Failed to update video");
    } finally {
      setLoading(false);
    }
  };

  const handleCodesChange = (e) => {
    setNumberOfCodes(e.target.value);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Edit Video</h2>
                <p className="text-sm text-gray-500">Update video information and settings</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                  <FaFileAlt className="w-4 h-4 text-purple-600" />
                  <span>Video Title</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter video title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                  required
                />
              </div>

              {/* Course Selection */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                  <FaBook className="w-4 h-4 text-purple-600" />
                  <span>Course</span>
                </label>
                <select
                  name="courseId"
                  value={formData.courseId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 bg-white"
                  required
                >
                  <option value="" disabled>Select a course</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course._id}>{course.title}</option>
                  ))}
                </select>
              </div>

              {/* YouTube Link - Only for non-segmented videos */}
              {!formData.isSegmented && (
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <FaYoutube className="w-4 h-4 text-red-600" />
                    <span>YouTube Link</span>
                  </label>
                  <input
                    type="url"
                    name="youtubeLink"
                    value={formData.youtubeLink}
                    onChange={handleChange}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>
              )}

              {/* Access Codes */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Generate More Access Codes
                </label>
                <input
                  type="number"
                  name="numberOfCodes"
                  value={numberOfCodes}
                  onChange={handleCodesChange}
                  placeholder="Enter number of codes"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                />
                <button
                  type="button"
                  onClick={handleDetailsPage}
                  className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 font-medium flex items-center justify-center space-x-2"
                >
                  <FaEye className="w-4 h-4" />
                  <span>View Video Details</span>
                </button>
              </div>

              {/* Image URL */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                  <FaImage className="w-4 h-4 text-purple-600" />
                  <span>Thumbnail Image URL</span>
                </label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                />
              </div>

              {/* Image Preview */}
              {formData.imageUrl && (
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Preview</label>
                  <div className="relative">
                    <img
                      src={formData.imageUrl}
                      alt="Video Thumbnail"
                      className="w-full h-40 object-cover rounded-xl border border-gray-200"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div className="hidden w-full h-40 bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500">
                      <span>Image not available</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Video Type Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                <FaVideo className="w-4 h-4 text-purple-600" />
                <span>Video Type</span>
              </label>
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isSegmented"
                    checked={formData.isSegmented}
                    onChange={handleChange}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span className="text-gray-700 font-medium">Segmented Video</span>
                </label>
              </div>
              <p className="text-xs text-gray-500">
                {formData.isSegmented 
                  ? "This video is divided into multiple segments" 
                  : "This is a regular video with a single YouTube link"}
              </p>
            </div>

            {/* Segmented Video Fields */}
            {formData.isSegmented && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <FaVideo className="w-4 h-4 text-purple-600" />
                    <span>Video Segments</span>
                  </label>
                  <button
                    type="button"
                    onClick={addSegment}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all duration-200 flex items-center space-x-2"
                  >
                    <FaPlus className="w-3 h-3" />
                    <span>Add Segment</span>
                  </button>
                </div>

                {formData.segments.map((segment, index) => (
                  <div key={index} className="border border-gray-200 rounded-xl p-6 space-y-4 bg-gray-50">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold text-gray-700 flex items-center space-x-2">
                        <FaVideo className="w-4 h-4 text-purple-600" />
                        <span>Segment {index + 1}</span>
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeSegment(index)}
                        className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors duration-200"
                      >
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Segment Name</label>
                        <input
                          type="text"
                          value={segment.name}
                          onChange={(e) => handleSegmentChange(index, 'name', e.target.value)}
                          placeholder="e.g., Part 1: Introduction"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Duration (seconds)</label>
                        <input
                          type="number"
                          value={segment.duration}
                          onChange={(e) => handleSegmentChange(index, 'duration', e.target.value)}
                          placeholder="e.g., 1800 for 30 minutes"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Video URL</label>
                      <input
                        type="url"
                        value={segment.url}
                        onChange={(e) => handleSegmentChange(index, 'url', e.target.value)}
                        placeholder="Enter video URL"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                        required
                      />
                    </div>
                  </div>
                ))}

                {formData.segments.length === 0 && (
                  <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                    <FaVideo className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">Click "Add Segment" to add video parts</p>
                  </div>
                )}
              </div>
            )}

            {/* Description Field - Full Width */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
                <FaFileAlt className="w-4 h-4 text-purple-600" />
                <span>Description</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe what this video covers..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 resize-none"
                required
              />
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-600 text-sm">{errorMessage}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-4">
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
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <FaSpinner className="w-4 h-4 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <span>Update Video</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeacherEditVideo;
