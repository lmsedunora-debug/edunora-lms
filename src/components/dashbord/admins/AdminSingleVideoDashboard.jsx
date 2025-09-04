"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import VideoDetails from "@/components/video/VideoDetails";
import AccessCodeTable from "@/components/video/AccessCodeTable";
import { usePathname } from "next/navigation";
import { FaVideo, FaKey, FaSpinner, FaArrowLeft } from "react-icons/fa";
import { useRouter } from "next/navigation";

const SingleVideoPage = () => {
  const [video, setVideo] = useState(null);
  const [allAccessCodes, setAllAccessCodes] = useState([]); // Store all codes
  const [filteredAccessCodes, setFilteredAccessCodes] = useState([]); // Store filtered codes
  const [filter, setFilter] = useState(""); // "active", "used", "expired"
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  // Extract the last segment of the URL
  const extractLastUrl = (fullUrl) => {
    const segments = fullUrl.split("/");
    return segments[segments.length - 1] || segments[segments.length - 2];
  };

  useEffect(() => {
    const fetchVideoDetails = async () => {
      const videoId = extractLastUrl(pathname);
      try {
        setLoading(true);
        setError("");

        // Fetch video details
        const videoResponse = await axios.get(`/api/vidoes/video/${videoId}`);
        setVideo(videoResponse.data);

        // Fetch all access codes for the video
        const accessCodeResponse = await axios.get(`/api/accessCodes/${videoId}`);
        setAllAccessCodes(accessCodeResponse.data); // Store all codes
        setFilteredAccessCodes(accessCodeResponse.data); // Initially, show all codes
      } catch (error) {
        console.error("Error fetching video details or access codes:", error);
        setError("Failed to load video details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideoDetails();
  }, [pathname]);

  const handleBackToVideos = () => {
    router.push("/teacher/videos");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-3">
              <FaSpinner className="w-8 h-8 animate-spin text-purple-600" />
              <span className="text-lg text-gray-600">Loading video details...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <p className="text-red-600 text-lg">{error}</p>
            <button
              onClick={handleBackToVideos}
              className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
            >
              Back to Videos
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 text-white py-8 px-8 rounded-xl shadow-xl mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToVideos}
                className="p-2 rounded-lg hover:bg-white/20 transition-colors duration-200"
              >
                <FaArrowLeft className="w-5 h-5" />
              </button>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <FaVideo className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Video Details</h1>
                <p className="text-purple-100 mt-1">Manage video information and access codes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Video Details Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-purple-100">
          <div className="flex items-center space-x-3 mb-6">
            <FaVideo className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Video Information</h2>
          </div>
          {video && <VideoDetails video={video} />}
        </div>

        {/* Access Codes Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center space-x-3 mb-6">
            <FaKey className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Access Codes</h2>
          </div>
          <AccessCodeTable
            accessCodes={filteredAccessCodes} // Pass filtered codes to the table
            filter={filter}
            onFilterChange={setFilter} // Update the filter state
          />
        </div>
      </div>
    </div>
  );
};

export default SingleVideoPage;
