import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AccessCodesPopup from "../popups/student/AccessCodesPopup";

export default function SegmentedVideoCard({
  title,
  description,
  imageUrl,
  videoId,
  urlToNavigate,
  isSegmented,
  segments = []
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSegments, setShowSegments] = useState(false);

  const extractDriveFileId = (url) => {
    if (!url || typeof url !== 'string') return null;
    try {
      const match = url.match(/\/d\/([a-zA-Z0-9_-]+)\//);
      return match ? match[1] : null;
    } catch (error) {
      console.error('Error extracting drive file ID:', error);
      return null;
    }
  };

  // Extract Google Drive file ID with additional validation
  const driveFileId = extractDriveFileId(imageUrl);
  const driveEmbedUrl = driveFileId && imageUrl && imageUrl.includes('drive.google.com')
    ? `https://drive.google.com/file/d/${driveFileId}/preview`
    : null;

  // Limit description to 100 characters
  const truncatedDescription = description && description.length > 100 ? description.slice(0, 100) + "..." : description || "";

  // Format duration from seconds to readable format
  const formatDuration = (seconds) => {
    if (!seconds) return "";
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  // Safe image URL handling
  const safeImageUrl = (() => {
    try {
      if (!imageUrl || typeof imageUrl !== 'string') {
        return "/images/oracle-logo2.jpeg";
      }
      // Basic URL validation
      if (imageUrl.startsWith('http') || imageUrl.startsWith('/')) {
        return imageUrl;
      }
      return "/images/oracle-logo2.jpeg";
    } catch (error) {
      console.error('Error processing image URL:', error);
      return "/images/oracle-logo2.jpeg";
    }
  })();

  try {
    return (
      <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-purple-100 hover:border-purple-300 transform hover:-translate-y-3 h-full relative">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          {driveEmbedUrl ? (
            // Google Drive Iframe
            <div className="relative w-full aspect-video overflow-hidden bg-gradient-to-br from-purple-100 to-purple-200">
              <iframe
                src={driveEmbedUrl}
                className="absolute inset-0 w-full h-full group-hover:scale-110 transition-transform duration-500"
                style={{
                  border: "none",
                  pointerEvents: "none",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transformOrigin: "center",
                }}
                allowFullScreen={false}
              ></iframe>
            </div>
          ) : (
            // Regular Image
            <div className="relative w-full aspect-video overflow-hidden bg-gradient-to-br from-purple-100 to-purple-200">
              <Image
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                alt={title || "Video thumbnail"}
                src={safeImageUrl}
                onError={(e) => {
                  e.target.src = "/images/oracle-logo2.jpeg";
                }}
              />
            </div>
          )}
          
          {/* Overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Segmented Video Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-purple-700 border border-purple-200 shadow-sm">
              {segments.length} Parts
            </span>
          </div>

          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <svg className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>

          {/* Total Duration Badge */}
          <div className="absolute bottom-4 right-4">
            <div className="flex items-center space-x-1 px-2 py-1 bg-black/70 backdrop-blur-sm rounded-lg text-white text-xs font-medium">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{segments.reduce((total, seg) => total + (seg.duration || 0), 0) > 0 ? formatDuration(segments.reduce((total, seg) => total + (seg.duration || 0), 0)) : "Multi-part"}</span>
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2 mb-3 leading-tight">
            {title}
          </h3>
          
          {/* Description with See More/Less */}
          <div className="mb-4">
            <p className="text-sm text-gray-600 leading-relaxed">
              {isExpanded ? description : truncatedDescription}
              {description && description.length > 100 && (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsExpanded(!isExpanded);
                  }}
                  className="text-purple-600 text-sm ml-1 hover:text-purple-700 font-medium"
                >
                  {isExpanded ? "See Less" : "...See More"}
                </button>
              )}
            </p>
          </div>

          {/* Show Segments Button for Segmented Videos */}
          {isSegmented && segments && segments.length > 0 && (
            <div className="mb-4">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowSegments(!showSegments);
                }}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-1"
              >
                <span>{showSegments ? "Hide Parts" : `Show ${segments.length} Parts`}</span>
                <svg className={`w-4 h-4 transform transition-transform duration-200 ${showSegments ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}

          {/* Segments List */}
          {showSegments && isSegmented && segments && segments.length > 0 && (
            <div className="mb-4 p-3 bg-purple-50 rounded-lg border border-purple-100">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Video Parts:</h4>
              <div className="space-y-2">
                {Array.isArray(segments) && segments.map((segment, index) => {
                  try {
                    return (
                      <div key={index} className="text-xs text-gray-600 bg-white p-2 rounded border border-purple-100">
                        <div className="font-medium text-purple-700">{segment?.name || `Part ${index + 1}`}</div>
                        {segment?.duration && (
                          <div className="text-gray-500 flex items-center space-x-1 mt-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{formatDuration(segment.duration)}</span>
                          </div>
                        )}
                      </div>
                    );
                  } catch (error) {
                    console.error('Error rendering segment:', error);
                    return (
                      <div key={index} className="text-xs text-gray-600 bg-white p-2 rounded border border-purple-100">
                        <div className="font-medium text-purple-700">Part {index + 1}</div>
                      </div>
                    );
                  }
                })}
              </div>
            </div>
          )}
          
          {/* Video Meta */}
          <div className="flex items-center justify-between">
            {/* Stats */}
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="font-medium">Segmented</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">{segments.length} parts</span>
              </div>
            </div>
            
            {/* Enroll Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="flex items-center text-purple-600 font-semibold hover:text-purple-700 transition-colors duration-300"
            >
              <span className="text-sm mr-2">Enroll Now</span>
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-200 transition-colors duration-300">
                <svg className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>

          {/* Progress Bar (for enrolled videos) */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span>Video Progress</span>
              <span>0%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-purple-600 h-1.5 rounded-full transition-all duration-300" style={{ width: '0%' }}></div>
            </div>
          </div>
        </div>

        {/* Hover Effect Border */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-300 rounded-2xl transition-colors duration-300 pointer-events-none"></div>

        <AccessCodesPopup
          videoId={videoId}
          isOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          urlToNavigate={urlToNavigate}
        />
      </div>
    );
   } catch (error) {
     console.error('Error rendering SegmentedVideoCard:', error);
     // Fallback to a simple card if there's an error
     return (
       <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
         <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-200">
           <div className="flex items-center justify-center h-full text-gray-500">
             <p>Video thumbnail</p>
           </div>
         </div>
         <div className="flex flex-col pt-2">
           <div className="text-lg md:text-base font-medium group-hover:text-pink-700 transition line-clamp-2">
             {title || "Video"}
           </div>
           <p className="text-xs text-muted-foreground">
             {description || "No description available"}
           </p>
         </div>
         <div className="flex justify-center mt-3">
           <button
             onClick={() => setIsModalOpen(true)}
             className="px-6 py-2 text-sm text-white bg-yellow-500 rounded-lg hover:bg-yellow-600 transition"
           >
             Enroll
           </button>
         </div>
         <AccessCodesPopup
           videoId={videoId}
           isOpen={isModalOpen}
           setIsModalOpen={setIsModalOpen}
           urlToNavigate={urlToNavigate}
         />
       </div>
     );
   }
 }
