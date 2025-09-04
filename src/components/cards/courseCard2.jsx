import React, { useState } from "react";
import Link from "next/link";
import { FaPlay, FaBook, FaSpinner, FaGraduationCap } from "react-icons/fa";

export default function CourseCard2({ title, category, imageUrl, id, duration }) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
  };

  const convertToEmbedUrl = (url) => {
    if (!url) return null;
    
    // Handle YouTube URLs
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }
    
    // Handle YouTube embed URLs
    if (url.includes('youtube.com/embed/')) {
      return url;
    }
    
    // Handle Google Drive URLs
    if (url.includes('drive.google.com')) {
      const match = url.match(/\/d\/([a-zA-Z0-9_-]+)\//);
      if (match) {
        return `https://drive.google.com/file/d/${match[1]}/preview`;
      }
    }
    
    return null;
  };

  const embedUrl = convertToEmbedUrl(imageUrl);

  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-purple-300">
      {/* Image/Iframe Container */}
      <div className="relative h-40 overflow-hidden">
        {imageLoading && (embedUrl || (imageUrl && !imageError)) && (
          <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
            <FaSpinner className="w-6 h-6 animate-spin text-gray-400" />
          </div>
        )}
        
        {embedUrl ? (
          <iframe
            src={embedUrl}
            className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
              imageLoading ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            style={{
              border: "none",
              transformOrigin: "center",
            }}
            allowFullScreen={false}
          />
        ) : imageUrl && !imageError ? (
          <img
            src={imageUrl}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              imageLoading ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-100 to-purple-200 flex flex-col items-center justify-center">
            <FaGraduationCap className="w-12 h-12 text-purple-400 mb-2" />
            <span className="text-xs text-purple-600 font-medium text-center px-2">
              {category || "Course"}
            </span>
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-600 text-white shadow-lg">
            {category || "Course"}
          </span>
        </div>

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
            <FaPlay className="w-6 h-6 text-purple-600 ml-1" />
          </div>
        </div>

        {/* Duration Badge */}
        {duration && (
          <div className="absolute bottom-3 right-3">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-black/70 text-white backdrop-blur-sm">
              {duration}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors duration-200">
          {title}
        </h3>

        {/* Status Indicator */}
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Available
          </span>
          <span className="text-xs text-gray-500">HD Quality</span>
        </div>

        {/* Explore Button */}
        <Link href={`/student/videos/${id}`}>
          <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg">
            Explore Course
          </button>
        </Link>
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-purple-300 transition-colors duration-300 pointer-events-none" />
    </div>
  );
}

