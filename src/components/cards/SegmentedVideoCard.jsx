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
      <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
      {driveEmbedUrl ? (
        // Google Drive Iframe
        <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-200">
          <iframe
            src={driveEmbedUrl}
            className="absolute inset-0 w-full h-full"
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
          <div className="relative w-full aspect-video rounded-md overflow-hidden">
            <Image
              fill
              className="object-cover"
              alt={title || "Video thumbnail"}
              src={safeImageUrl}
              onError={(e) => {
                e.target.src = "/images/oracle-logo2.jpeg";
              }}
            />
          </div>
        )}

      <div className="flex flex-col pt-2">
        <div className="text-lg md:text-base font-medium group-hover:text-pink-700 transition line-clamp-2">
          {title}
          {isSegmented && (
            <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {segments.length} Parts
            </span>
          )}
        </div>

        {/* Description with See More/Less */}
        <p className="text-xs text-muted-foreground">
          {isExpanded ? description : truncatedDescription}
          {description && description.length > 100 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-black-500 text-xs ml-1 hover:underline"
            >
              {isExpanded ? "See Less" : "...See More"}
            </button>
          )}
        </p>

        {/* Show Segments Button for Segmented Videos */}
        {isSegmented && segments && segments.length > 0 && (
          <div className="mt-2">
            <button
              onClick={() => setShowSegments(!showSegments)}
              className="text-sm text-blue-600 hover:text-blue-800 underline"
            >
              {showSegments ? "Hide Parts" : `Show ${segments.length} Parts`}
            </button>
          </div>
        )}

        {/* Segments List */}
        {showSegments && isSegmented && segments && segments.length > 0 && (
          <div className="mt-3 space-y-2">
            <h4 className="text-sm font-medium text-gray-700">Video Parts:</h4>
            {Array.isArray(segments) && segments.map((segment, index) => {
              try {
                return (
                  <div key={index} className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                    <div className="font-medium">{segment?.name || `Part ${index + 1}`}</div>
                    {segment?.duration && (
                      <div className="text-gray-500">
                        Duration: {formatDuration(segment.duration)}
                      </div>
                    )}
                  </div>
                );
              } catch (error) {
                console.error('Error rendering segment:', error);
                return (
                  <div key={index} className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                    <div className="font-medium">Part {index + 1}</div>
                  </div>
                );
              }
            })}
          </div>
        )}
      </div>

      {/* Action Button */}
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
