"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaYoutube, FaImage, FaBook, FaFileAlt, FaSpinner, FaPlus, FaTrash, FaVideo } from "react-icons/fa";

const TeacherVideoCreation = ({ teacherId, onClose, onVideoCreated }) => {
  const [videoData, setVideoData] = useState({
    title: "",
    description: "",
    courseId: "",
    youtubeLink: "",
    imageUrl: "",
    isSegmented: false,
    segments: []
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [courses, setCourses] = useState([]);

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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setVideoData({ 
      ...videoData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  // Handle segment changes
  const handleSegmentChange = (index, field, value) => {
    const updatedSegments = [...videoData.segments];
    updatedSegments[index] = { ...updatedSegments[index], [field]: value };
    setVideoData({ ...videoData, segments: updatedSegments });
  };

  // Add new segment
  const addSegment = () => {
    setVideoData({
      ...videoData,
      segments: [...videoData.segments, { name: "", url: "", duration: "", order: videoData.segments.length + 1 }]
    });
  };

  // Remove segment
  const removeSegment = (index) => {
    const updatedSegments = videoData.segments.filter((_, i) => i !== index);
    // Reorder segments
    const reorderedSegments = updatedSegments.map((segment, i) => ({
      ...segment,
      order: i + 1
    }));
    setVideoData({ ...videoData, segments: reorderedSegments });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // Validate segments if video is segmented
      if (videoData.isSegmented && videoData.segments.length === 0) {
        throw new Error("Segmented videos must have at least one segment");
      }

      // Validate segment data
      if (videoData.isSegmented) {
        for (let i = 0; i < videoData.segments.length; i++) {
          const segment = videoData.segments[i];
          if (!segment.name || !segment.url) {
            throw new Error(`Segment ${i + 1} must have both name and URL`);
          }
        }
      }

      // Prepare request data
      const requestData = {
        title: videoData.title,
        description: videoData.description,
        courseId: videoData.courseId,
        imageUrl: videoData.imageUrl,
        isSegmented: videoData.isSegmented,
      };

      // Add youtubeLink for non-segmented videos
      if (!videoData.isSegmented) {
        requestData.youtubeLink = videoData.youtubeLink;
      }

      // Add segments for segmented videos
      if (videoData.isSegmented) {
        requestData.segments = videoData.segments.map(segment => ({
          ...segment,
          duration: segment.duration ? parseInt(segment.duration) : undefined
        }));
      }

      const response = await axios.post("/api/newVideo", requestData);

      if (response.status === 201) {
        onVideoCreated(response.data);
        setVideoData({ 
          title: "", 
          description: "", 
          courseId: "", 
          youtubeLink: "", 
          imageUrl: "",
          isSegmented: false,
          segments: []
        });
        onClose();
      } else {
        throw new Error("Video creation failed.");
      }
    } catch (error) {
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
          <FaFileAlt className="w-4 h-4 text-purple-600" />
          <span>Video Title</span>
        </label>
        <input
          type="text"
          name="title"
          value={videoData.title}
          onChange={handleChange}
          placeholder="Enter an engaging video title..."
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
          value={videoData.description}
          onChange={handleChange}
          placeholder="Describe what this video covers..."
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 placeholder-gray-400 resize-none"
          rows={4}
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
          value={videoData.courseId}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 bg-white"
          required
        >
          <option value="" disabled>
            Select a course for this video
          </option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      {/* Image URL */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
          <FaImage className="w-4 h-4 text-purple-600" />
          <span>Thumbnail Image URL</span>
        </label>
        <input
          type="text"
          name="imageUrl"
          value={videoData.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 placeholder-gray-400"
          required
        />
        <p className="text-xs text-gray-500">Enter a URL for the video thumbnail image</p>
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
              checked={videoData.isSegmented}
              onChange={handleChange}
              className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
            />
            <span className="text-gray-700 font-medium">Create as Segmented Video</span>
          </label>
        </div>
        <p className="text-xs text-gray-500">
          {videoData.isSegmented 
            ? "Segmented videos allow you to break content into multiple parts" 
            : "Regular videos use a single YouTube link"}
        </p>
      </div>

      {/* Regular Video Fields */}
      {!videoData.isSegmented && (
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 flex items-center space-x-2">
            <FaYoutube className="w-4 h-4 text-red-600" />
            <span>YouTube Link</span>
          </label>
          <input
            type="url"
            name="youtubeLink"
            value={videoData.youtubeLink}
            onChange={handleChange}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 placeholder-gray-400"
            required
          />
          <p className="text-xs text-gray-500">Enter the full YouTube video URL</p>
        </div>
      )}

      {/* Segmented Video Fields */}
      {videoData.isSegmented && (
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

          {videoData.segments.map((segment, index) => (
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

          {videoData.segments.length === 0 && (
            <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <FaVideo className="w-8 h-8 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">Click "Add Segment" to add video parts</p>
            </div>
          )}
        </div>
      )}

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
            <span>Create Video</span>
          )}
        </button>
      </div>
    </form>
  );
};

export default TeacherVideoCreation;
