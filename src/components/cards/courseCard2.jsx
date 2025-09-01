 "use client"

// import React from "react";
// import Link from "next/link";
// import * as BiIcons from "react-icons/bi";

// export default function CourseCard2({ title, category, imageUrl, id }) {
  
  


//   // Google Drive Embed Link
//   //const driveEmbedUrl = `https://drive.google.com/file/d/${driveFileId}/preview`;

//   return (
//     <Link href={`/${id}`}>
//       <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
//         {/* Wrapper for the iframe (Fixes Aspect Ratio) */}
//         <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-200">
//           {/* Google Drive Iframe */}
//           <iframe
//             src={imageUrl}
//             className="absolute inset-0 w-full h-full"
//             style={{
//               border: "none",
//               pointerEvents: "none", // Disable clicks
//               width: "100%",
//               height: "100%",
//               objectFit: "cover", // Ensures full coverage
//               transform: "scale(1.4, 1)", // Scale width only (1.4x), keep height the same
//               transformOrigin: "center", // Keep it centered
//             }}
//             allowFullScreen={false} // No fullscreen option
//           ></iframe>
//         </div>

//         {/* Course Info */}
//         <div className="flex flex-col pt-2">
//           <div className="text-lg md:text-base font-medium group-hover:text-yellow-500 transition line-clamp-2">
//             {title}
//           </div>
//           <p className="text-xs text-muted-foreground">{category}</p>

        
//         </div>
//       </div>
//     </Link>
//   );
// }

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function CourseCard2({ title, category, imageUrl, id, duration }) {
  // Function to extract Google Drive file ID
  const extractDriveFileId = (url) => {
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)\//);
    return match ? match[1] : null;
  };

  // Extract Google Drive file ID
  const driveFileId = extractDriveFileId(imageUrl);
  const driveEmbedUrl = driveFileId
    ? `https://drive.google.com/file/d/${driveFileId}/preview`
    : null;

  return (
    <Link href={`/${id}`}>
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
                alt={title}
                src={imageUrl}
              />
            </div>
          )}
          
          {/* Overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-purple-700 border border-purple-200 shadow-sm">
              {category}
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

          {/* Duration Badge */}
          <div className="absolute bottom-4 right-4">
            <div className="flex items-center space-x-1 px-2 py-1 bg-black/70 backdrop-blur-sm rounded-lg text-white text-xs font-medium">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{duration}</span>
            </div>
          </div>
        </div>

        {/* Course Info */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2 mb-3 leading-tight">
            {title}
          </h3>
          
          {/* Course Meta */}
          <div className="flex items-center justify-between">
            {/* Stats */}
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="font-medium">Active</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">{duration}</span>
              </div>
            </div>
            
            {/* View Course Button */}
            <div className="flex items-center text-purple-600 font-semibold group-hover:text-purple-700 transition-colors duration-300">
              <span className="text-sm mr-2">Explore</span>
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-200 transition-colors duration-300">
                <svg className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Progress Bar (Optional - can be used for enrolled courses) */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span>Course Progress</span>
              <span>0%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-purple-600 h-1.5 rounded-full transition-all duration-300" style={{ width: '0%' }}></div>
            </div>
          </div>
        </div>

        {/* Hover Effect Border */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-300 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
      </div>
    </Link>
  );
}

