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
    <div className="w-full h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 text-white">
        <div className="px-8 py-6">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center text-purple-200 text-sm mb-3">
              <span>Video Course</span>
              <svg className="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span>{videoData.title}</span>
            </div>
            
            {/* Main Title */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white mb-2 leading-tight">
                  {videoData.title}
                </h1>
                <p className="text-purple-100 text-lg leading-relaxed max-w-3xl">
                  {videoData.description}
                </p>
              </div>
              
              {/* Stats Card */}
              <div className="ml-8 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">
                    {videoData.segments.length}
                  </div>
                  <div className="text-purple-200 text-sm">Video Parts</div>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm text-purple-200 mb-2">
                <span>Progress</span>
                <span>Part {currentSegmentIndex + 1} of {videoData.segments.length}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-400 to-purple-300 h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${((currentSegmentIndex + 1) / videoData.segments.length) * 100}%` }}
                ></div>
              </div>
            </div>
            
            {/* Current Segment Info */}
            {currentSegment && (
              <div className="mt-4 flex items-center space-x-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                  <div className="text-purple-200 text-sm">Currently Playing</div>
                  <div className="text-white font-semibold">{currentSegment.name}</div>
                </div>
                {currentSegment.duration && (
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                    <div className="text-purple-200 text-sm">Duration</div>
                    <div className="text-white font-semibold">{formatDuration(currentSegment.duration)}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

             {/* Main Content */}
       <div className="flex h-full mt-4">
        {/* Main Video Area */}
        <div className="flex-1 p-6">
          <div className="bg-black rounded-lg overflow-hidden shadow-lg h-full">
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
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {currentSegment.name}
              </h3>
              {currentSegment.duration && (
                <p className="text-gray-600 text-sm">
                  Duration: {formatDuration(currentSegment.duration)}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Playlist Sidebar */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="bg-gradient-to-b from-purple-600 to-purple-700 px-4 py-3">
            <h3 className="text-white font-semibold text-lg">Video Parts</h3>
            <p className="text-purple-100 text-sm">Click to switch between parts</p>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {videoData.segments.map((segment, index) => (
              <div
                key={index}
                onClick={() => handleSegmentClick(index)}
                className={`p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                  currentSegmentIndex === index 
                    ? 'bg-purple-50 border-l-4 border-l-purple-600' 
                    : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Play Button or Number */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentSegmentIndex === index
                      ? 'bg-purple-600 text-white'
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
                        ? 'text-purple-600' 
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
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex space-x-2">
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
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SegmentedVideoPlayer;
