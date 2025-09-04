
"use client";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import VideoCard from "@/components/cards/videoCard";
import SegmentedVideoCard from "@/components/cards/SegmentedVideoCard";
import CourseBanner from "@/components/cards/courseBanner";
import { FaSpinner } from "react-icons/fa";

const StudentVideoDashboard = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const pathname = usePathname();

  // Extract course ID from URL
  const courseId = pathname.split("/").pop();

  useEffect(() => {
    // Reset page and videos when course changes
    setPage(1);
    setVideos([]);
    setHasMore(true);
    fetchData(1, true);
  }, [pathname]);

  useEffect(() => {
    // Fetch more videos when page > 1
    if (page > 1) {
      fetchData(page, false);
    }
  }, [page]);

  const fetchData = async (pageNum, reset = false) => {
    try {
      if (reset) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      const response = await fetch(`/api/videos/course/${courseId}?page=${pageNum}&limit=12`);
      const data = await response.json();

      if (reset) {
        setVideos(data.videos || []);
      } else {
        setVideos(prev => [...prev, ...(data.videos || [])]);
      }

      setHasMore(data.hasMore);
    } catch (error) {
      console.error("Error fetching videos:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMoreVideos = () => {
    if (!loadingMore && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-32">
            <FaSpinner className="w-8 h-8 animate-spin text-purple-600" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-4">
      <div className="max-w-7xl mx-auto px-4">
        {/* Course Banner */}
        <div className="mb-6">
          <CourseBanner />
        </div>

        {/* Videos Grid */}
        {videos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map((video) => (
              video.isSegmented ? (
                <SegmentedVideoCard
                  key={video._id}
                  title={video.title}
                  description={video.description}
                  imageUrl={video.imageUrl}
                  videoId={video._id}
                  segments={video.segments}
                />
              ) : (
                <VideoCard
                  key={video._id}
                  title={video.title}
                  description={video.description}
                  imageUrl={video.imageUrl}
                  videoId={video._id}
                  youtubeLink={video.youtubeLink}
                />
              )
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 text-lg">No videos available for this course.</p>
          </div>
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="text-center mt-6">
            <button
              onClick={loadMoreVideos}
              disabled={loadingMore}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingMore ? (
                <div className="flex items-center space-x-2">
                  <FaSpinner className="w-4 h-4 animate-spin" />
                  <span>Loading...</span>
                </div>
              ) : (
                "Load More Videos"
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentVideoDashboard;
