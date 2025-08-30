"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

const VideoCreationForm = ({ onClose, onVideoCreated }) => {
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

  // Fetch all courses for the admin dropdown menu
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(`/api/courses/`);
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

  // Handle input changes for video details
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

  // Handle form submission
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

      // Send POST request to backend
      const response = await axios.post("/api/newVideo", requestData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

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
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-600 font-medium mb-1">Title</label>
        <input
          type="text"
          name="title"
          value={videoData.title}
          onChange={handleChange}
          placeholder="Enter video title"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        />
      </div>

      <div>
        <label className="block text-gray-600 font-medium mb-1">Description</label>
        <textarea
          name="description"
          value={videoData.description}
          onChange={handleChange}
          placeholder="Enter video description"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-gray-600 font-medium mb-1">Course</label>
        <select
          name="courseId"
          value={videoData.courseId}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        >
          <option value="" disabled>
            Select a course
          </option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-gray-600 font-medium mb-1">Image URL</label>
        <input
          type="text"
          name="imageUrl"
          value={videoData.imageUrl}
          onChange={handleChange}
          placeholder="Enter video image URL"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        />
      </div>

      {/* Video Type Selection */}
      <div className="flex items-center space-x-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            name="isSegmented"
            checked={videoData.isSegmented}
            onChange={handleChange}
            className="mr-2"
          />
          <span className="text-gray-600 font-medium">Create as Segmented Video</span>
        </label>
      </div>

      {/* Regular Video Fields */}
      {!videoData.isSegmented && (
        <div>
          <label className="block text-gray-600 font-medium mb-1">YouTube Link</label>
          <input
            type="url"
            name="youtubeLink"
            value={videoData.youtubeLink}
            onChange={handleChange}
            placeholder="Enter YouTube video link"
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
            required
          />
        </div>
      )}

      {/* Segmented Video Fields */}
      {videoData.isSegmented && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="block text-gray-600 font-medium">Video Segments</label>
            <button
              type="button"
              onClick={addSegment}
              className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
            >
              Add Segment
            </button>
          </div>

          {videoData.segments.map((segment, index) => (
            <div key={index} className="border border-gray-300 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-gray-700">Segment {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => removeSegment(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Segment Name</label>
                <input
                  type="text"
                  value={segment.name}
                  onChange={(e) => handleSegmentChange(index, 'name', e.target.value)}
                  placeholder="e.g., Part 1: Introduction"
                  className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Video URL</label>
                <input
                  type="url"
                  value={segment.url}
                  onChange={(e) => handleSegmentChange(index, 'url', e.target.value)}
                  placeholder="Enter video URL"
                  className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Duration (seconds, optional)</label>
                <input
                  type="number"
                  value={segment.duration}
                  onChange={(e) => handleSegmentChange(index, 'duration', e.target.value)}
                  placeholder="e.g., 1800 for 30 minutes"
                  className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
                />
              </div>
            </div>
          ))}

          {videoData.segments.length === 0 && (
            <p className="text-gray-500 text-sm">Click "Add Segment" to add video parts</p>
          )}
        </div>
      )}

      {errorMessage && <p className="text-red-500">{errorMessage}</p>}

      <button
        type="submit"
        className={`w-full px-4 py-2 rounded-lg ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "text-black-700 hover:text-white border border-yellow-500 hover:bg-yellow-500"
        }`}
        disabled={loading}
      >
        {loading ? "Creating Video..." : "Create Video"}
      </button>
    </form>
  );
};

export default VideoCreationForm;
