'use client';
import React, { useEffect, useState, useRef } from "react";
import { FaExpand, FaCompress, FaPlay, FaInfoCircle, FaUser, FaClock, FaYoutube } from "react-icons/fa";

function YoutubeIfram({
  url,
  title,
  category,
  phoneNumber,
}) {
  const size = useWindowSize();
  const iframeContainerRef = useRef(null);
  const [currentWidth, setCurrentWidth] = useState(size.width - 280);
  const [currentHeight, setCurrentHeight] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [watermarkPosition, setWatermarkPosition] = useState({ top: 10, left: 10 });

  // Handle resizing
  useEffect(() => {
    if (!isFullscreen) {
      if (size.width <= 680) {
        setCurrentWidth(size.width - 50);
        setCurrentHeight(size.height / 2.5);
      } else {
        setCurrentWidth(size.width - 450);
        setCurrentHeight(size.height / 1.5);
      }
    }
  }, [size, isFullscreen]);

  // Move the watermark randomly inside the iframe
  useEffect(() => {
    const interval = setInterval(() => {
      setWatermarkPosition({
        top: Math.random() * (currentHeight - 30),
        left: Math.random() * (currentWidth - 100),
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [currentWidth, currentHeight]);

  // Toggle fullscreen mode
  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  return (
    <div className="w-full h-screen bg-gray-50">
      {/* Header - Matching Segmented Video Design */}
      <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 text-white">
        <div className="px-8 py-6">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center text-purple-200 text-sm mb-3">
              <span>Video Course</span>
              <svg className="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span>{title}</span>
            </div>
            
            {/* Main Title */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white mb-2 leading-tight">
                  {title}
                </h1>
                <p className="text-purple-100 text-lg leading-relaxed max-w-3xl">
                  {category}
                </p>
              </div>
              
              {/* Stats Card */}
              <div className="ml-8 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">
                    1
                  </div>
                  <div className="text-purple-200 text-sm">Video Part</div>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm text-purple-200 mb-2">
                <span>Progress</span>
                <span>Complete Video</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-400 to-purple-300 h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: "100%" }}
                ></div>
              </div>
            </div>
            
            {/* Current Video Info */}
            <div className="mt-4 flex items-center space-x-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                <div className="text-purple-200 text-sm">Currently Playing</div>
                <div className="text-white font-semibold">Full Video</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                <div className="text-purple-200 text-sm">Format</div>
                <div className="text-white font-semibold">YouTube</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                <div className="text-purple-200 text-sm">Student</div>
                <div className="text-white font-semibold">{phoneNumber}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Matching Segmented Video Layout */}
      <div className="flex h-full mt-4">
        {/* Main Video Area */}
        <div className="flex-1 p-6">
          <div className="bg-black rounded-lg overflow-hidden shadow-lg h-full">
            <div className="aspect-video relative">
              {/* Video Player */}
              <div
                ref={iframeContainerRef}
                className={`relative ${isFullscreen ? "fullscreen-container" : ""}`}
                style={{
                  width: isFullscreen ? "100vw" : "100%",
                  height: isFullscreen ? "100vh" : "100%",
                  transition: "all 0.3s ease-in-out",
                }}
              >
                {/* Transparent div to block interactions */}
                <div
                  className="absolute"
                  style={{
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "20%",
                    background: "transparent",
                    zIndex: 5,
                    pointerEvents: "auto",
                  }}
                ></div>

                {/* YouTube iframe */}
                <iframe
                  id="iframe"
                  className="w-full h-full"
                  src={url}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  sandbox="allow-presentation allow-forms allow-scripts allow-pointer-lock allow-same-origin allow-top-navigation"
                />

                {/* Watermark */}
                <div
                  className="absolute text-white text-sm font-bold bg-black/60 backdrop-blur-sm p-2 rounded-lg border border-white/20"
                  style={{
                    top: watermarkPosition.top,
                    left: watermarkPosition.left,
                    pointerEvents: "none",
                  }}
                >
                  <div className="flex items-center space-x-2">
                    <FaUser className="w-3 h-3" />
                    <span>{phoneNumber}</span>
                  </div>
                </div>

                {/* Fullscreen toggle button */}
                <button
                  className={`absolute bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2 ${
                    isFullscreen ? "px-4 py-2" : "px-4 py-2"
                  }`}
                  style={{
                    bottom: 16,
                    right: 16,
                  }}
                  onClick={toggleFullscreen}
                >
                  {isFullscreen ? (
                    <>
                      <FaCompress className="w-4 h-4" />
                      <span>Exit Fullscreen</span>
                    </>
                  ) : (
                    <>
                      <FaExpand className="w-4 h-4" />
                      <span>Fullscreen</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          
          {/* Current Video Info - Matching Segmented Video Style */}
          <div className="mt-4 p-4 bg-white rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {title}
            </h3>
            <p className="text-gray-600 text-sm">
              {category}
            </p>
          </div>
        </div>

        {/* Right Sidebar - Matching Segmented Video Style */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="bg-gradient-to-b from-purple-600 to-purple-700 px-4 py-3">
            <h3 className="text-white font-semibold text-lg">Video Information</h3>
            <p className="text-purple-100 text-sm">Single video content</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Video Details */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                <FaYoutube className="w-4 h-4 text-red-600" />
                <span>Video Details</span>
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium text-gray-900">Single Video</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Format:</span>
                  <span className="font-medium text-gray-900">YouTube</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quality:</span>
                  <span className="font-medium text-gray-900">HD</span>
                </div>
              </div>
            </div>

            {/* Student Information */}
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <h4 className="font-medium text-purple-900 mb-3 flex items-center space-x-2">
                <FaUser className="w-4 h-4 text-purple-600" />
                <span>Student Access</span>
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-purple-700">Phone:</span>
                  <span className="font-medium text-purple-900">{phoneNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-700">Status:</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Information */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-3 flex items-center space-x-2">
                <FaClock className="w-4 h-4 text-blue-600" />
                <span>Progress</span>
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-700">Completion:</span>
                  <span className="font-medium text-blue-900">100%</span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "100%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls - Matching Segmented Video Style */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex space-x-2">
              <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2">
                <FaPlay className="w-4 h-4" />
                <span>Watch Again</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Custom hook for window size
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return windowSize;
}

export default YoutubeIfram;
