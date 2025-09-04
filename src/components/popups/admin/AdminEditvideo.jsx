"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import { FaEdit, FaTimes, FaVideo, FaBook, FaYoutube, FaImage, FaPlus, FaTrash, FaSave, FaPlay, FaClock } from "react-icons/fa";

const AdminEditVideo = ({ show, handleClose, videoData, id, fetchVideos }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    courseId: "",
    youtubeLink: "",
    imageUrl: "",
    isSegmented: false,
  });
  const [segments, setSegments] = useState([]);
  const [numberOfCodes, setNumberOfCodes] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  
  const router = useRouter();
  
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(`/api/courses`);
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
  }, []);

  // Sync formData with videoData when videoData changes
  useEffect(() => {
    if (videoData) {
      setFormData({
        title: videoData.title || "",
        description: videoData.description || "",
        courseId: videoData.courseId || "",
        youtubeLink: videoData.youtubeLink || "",
        imageUrl: videoData.imageUrl || "",
        isSegmented: videoData.isSegmented || false,
      });
      setSegments(videoData.segments || []);
      setNumberOfCodes("");
    }
  }, [videoData]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  // Handle segment changes
  const handleSegmentChange = (index, field, value) => {
    const updatedSegments = [...segments];
    updatedSegments[index] = { ...updatedSegments[index], [field]: value };
    setSegments(updatedSegments);
  };

  // Add new segment
  const addSegment = () => {
    setSegments([
      ...segments, 
      { 
        name: "", 
        url: "", 
        duration: "", 
        order: segments.length + 1 
      }
    ]);
  };

  // Remove segment
  const removeSegment = (index) => {
    const updatedSegments = segments.filter((_, i) => i !== index);
    // Reorder segments
    const reorderedSegments = updatedSegments.map((segment, i) => ({
      ...segment,
      order: i + 1
    }));
    setSegments(reorderedSegments);
  };

  const handleDetailsPage = () => {
    router.push(`/admin/video/${id}`);
  };

  // Handle form submission to update video data
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // Validate segments if video is segmented
      if (formData.isSegmented && segments.length === 0) {
        setErrorMessage("Segmented videos must have at least one segment");
        setLoading(false);
        return;
      }

      // Validate segment data
      if (formData.isSegmented) {
        for (let i = 0; i < segments.length; i++) {
          const segment = segments[i];
          if (!segment.name || !segment.url) {
            setErrorMessage(`Segment ${i + 1} must have both name and URL`);
            setLoading(false);
            return;
          }
        }
      }

      // Prepare the data to send
      const requestData = {
        title: formData.title,
        description: formData.description,
        courseId: formData.courseId,
        youtubeLink: formData.youtubeLink,
        numberOfCodes: numberOfCodes,
        imageUrl: formData.imageUrl,
        isSegmented: formData.isSegmented,
      };
      
      if (formData.isSegmented) {
        requestData.segments = segments;
      }

      // Log the data being sent for debugging
      console.log("Sending video update data:", requestData);

      const response = await axios.put(`/api/videos/updateVideoById/${id}`, requestData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Video update response:", response.data);
      fetchVideos();
      handleClose();
    } catch (error) {
      console.error("Error updating video:", error);
      if (error.response) {
        console.error("Error response:", error.response.data);
        setErrorMessage(error.response.data.message || `Error: ${error.response.status}`);
      } else if (error.request) {
        setErrorMessage("Network error - no response received");
      } else {
        setErrorMessage(error.message || "Failed to update video");
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle numberOfCodes change
  const handleCodesChange = (e) => {
    const value = e.target.value;
    setNumberOfCodes(value); 
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <FaEdit className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Edit Video</h2>
                <p className="text-blue-100 text-sm">Update video information and settings</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors duration-200"
            >
              <FaTimes className="w-6 h-6" />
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
            {/* Basic Information Section */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <FaVideo className="w-5 h-5 text-blue-600" />
                <span>Basic Information</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Title */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <FaVideo className="w-4 h-4 text-blue-600" />
                    <span>Video Title</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    required
                  />
                </div>

                {/* Course Selection */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <FaBook className="w-4 h-4 text-blue-600" />
                    <span>Course</span>
                  </label>
                  <select
                    name="courseId"
                    value={formData.courseId}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white"
                    required
                  >
                    <option value="" disabled>Select a course</option>
                    {courses.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <FaVideo className="w-4 h-4 text-blue-600" />
                    <span>Description</span>
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Video Type Section */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <FaPlay className="w-5 h-5 text-blue-600" />
                <span>Video Type</span>
              </h3>
              
              <div className="space-y-4">
                {/* Video Type Toggle */}
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="isSegmented"
                      checked={formData.isSegmented}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Segmented Video</span>
                  </label>
                  <span className="text-xs text-gray-500">
                    {formData.isSegmented ? "Video with multiple segments" : "Single video file"}
                  </span>
                </div>

                {/* YouTube Link (for non-segmented videos) */}
                {!formData.isSegmented && (
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                      <FaYoutube className="w-4 h-4 text-red-600" />
                      <span>YouTube Link</span>
                    </label>
                    <input
                      type="url"
                      name="youtubeLink"
                      value={formData.youtubeLink}
                      onChange={handleChange}
                      placeholder="Enter YouTube video link"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                      required
                    />
                  </div>
                )}

                {/* Segments Management (for segmented videos) */}
                {formData.isSegmented && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-md font-medium text-gray-900">Video Segments</h4>
                      <button
                        type="button"
                        onClick={addSegment}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                      >
                        <FaPlus className="w-4 h-4" />
                        <span>Add Segment</span>
                      </button>
                    </div>

                    {segments.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <FaPlay className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>No segments added yet. Click "Add Segment" to get started.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {segments.map((segment, index) => (
                          <div key={index} className="bg-white border border-gray-200 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h5 className="font-medium text-gray-900">Segment {segment.order}</h5>
                              <button
                                type="button"
                                onClick={() => removeSegment(index)}
                                className="p-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                              >
                                <FaTrash className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Name</label>
                                <input
                                  type="text"
                                  value={segment.name}
                                  onChange={(e) => handleSegmentChange(index, 'name', e.target.value)}
                                  placeholder="Segment name"
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                  required
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">URL</label>
                                <input
                                  type="url"
                                  value={segment.url}
                                  onChange={(e) => handleSegmentChange(index, 'url', e.target.value)}
                                  placeholder="Video URL"
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                  required
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Duration (min)</label>
                                <input
                                  type="number"
                                  value={segment.duration}
                                  onChange={(e) => handleSegmentChange(index, 'duration', e.target.value)}
                                  placeholder="Duration"
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Media & Settings Section */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <FaImage className="w-5 h-5 text-blue-600" />
                <span>Media & Settings</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Image URL */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <FaImage className="w-4 h-4 text-blue-600" />
                    <span>Thumbnail Image</span>
                  </label>
                  <input
                    type="url"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    placeholder="Enter image URL"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    required
                  />
                </div>

                {/* Access Codes */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <FaClock className="w-4 h-4 text-blue-600" />
                    <span>Generate Access Codes</span>
                  </label>
                  <input
                    type="number"
                    name="numberOfCodes"
                    value={numberOfCodes}
                    onChange={handleCodesChange}
                    placeholder="Number of access codes"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  />
                  <button
                    type="button"
                    onClick={handleDetailsPage}
                    className="w-full mt-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm"
                  >
                    View All Video Details
                  </button>
                </div>
              </div>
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
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <FaSave className="w-4 h-4" />
                    <span>Update Video</span>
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

export default AdminEditVideo;
