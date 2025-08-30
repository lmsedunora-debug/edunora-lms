'use client'

import React, { useState, useEffect } from 'react';

const SegmentedVideoPlayer = ({ videoData, convertToEmbedUrl }) => {
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [currentSegment, setCurrentSegment] = useState(null);

  useEffect(() => {
    if (videoData.segments && videoData.segments.length > 0) {
      setCurrentSegment(videoData.segments[0]);
    }
  }, [videoData]);

  const handleSegmentClick = (index) => {
    setCurrentSegmentIndex(index);
    setCurrentSegment(videoData.segments[index]);
  };

  const formatDuration = (seconds) => {
    if (!seconds) return "00:00";
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  if (!videoData.segments || videoData.segments.length === 0) {
    return <div className="text-center text-gray-500">No video segments available</div>;
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{videoData.title}</h1>
        <p className="text-gray-600 text-lg">{videoData.description}</p>
        <div className="flex items-center mt-3 text-sm text-gray-500">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
            {videoData.segments.length} Parts
          </span>
          <span className="mx-2">•</span>
          <span>Part {currentSegmentIndex + 1} of {videoData.segments.length}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex gap-6">
        {/* Main Video Area */}
        <div className="flex-1">
          <div className="bg-black rounded-xl overflow-hidden shadow-2xl">
            <div className="aspect-video relative">
              {currentSegment && (
                <iframe
                  src={convertToEmbedUrl(currentSegment.url) || currentSegment.url}
                  className="w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              )}
            </div>
          </div>
          
          {/* Current Segment Info */}
          {currentSegment && (
            <div className="mt-4 p-4 bg-white rounded-lg shadow-sm border">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {currentSegment.name}
              </h3>
              {currentSegment.duration && (
                <p className="text-gray-600">
                  Duration: {formatDuration(currentSegment.duration)}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Playlist Sidebar */}
        <div className="w-80 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-lg border overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3">
              <h3 className="text-white font-semibold text-lg">Video Parts</h3>
              <p className="text-blue-100 text-sm">Click to switch between parts</p>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {videoData.segments.map((segment, index) => (
                <div
                  key={index}
                  onClick={() => handleSegmentClick(index)}
                  className={`p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                    currentSegmentIndex === index 
                      ? 'bg-blue-50 border-l-4 border-l-blue-500' 
                      : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    {/* Play Button or Number */}
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentSegmentIndex === index
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {currentSegmentIndex === index ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        index + 1
                      )}
                    </div>
                    
                    {/* Segment Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-medium text-sm ${
                        currentSegmentIndex === index 
                          ? 'text-blue-600' 
                          : 'text-gray-900'
                      }`}>
                        {segment.name}
                      </h4>
                      {segment.duration && (
                        <p className="text-xs text-gray-500 mt-1">
                          {formatDuration(segment.duration)}
                        </p>
                      )}
                    </div>
                    
                    {/* Progress Indicator */}
                    {currentSegmentIndex === index && (
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-4 flex space-x-2">
            <button
              onClick={() => handleSegmentClick(Math.max(0, currentSegmentIndex - 1))}
              disabled={currentSegmentIndex === 0}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                currentSegmentIndex === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              Previous
            </button>
            <button
              onClick={() => handleSegmentClick(Math.min(videoData.segments.length - 1, currentSegmentIndex + 1))}
              disabled={currentSegmentIndex === videoData.segments.length - 1}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                currentSegmentIndex === videoData.segments.length - 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SegmentedVideoPlayer;
