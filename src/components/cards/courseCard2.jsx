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

export default function CourseCard2({ title, category, imageUrl, id }) {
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
      <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
        {/* Check if it's a Google Drive image or a regular image */}
        {driveEmbedUrl ? (
          // Google Drive Iframe
          <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-200">
            <iframe
              src={driveEmbedUrl}
              className="absolute inset-0 w-full h-full"
              style={{
                border: "none",
                pointerEvents: "none", // Disable clicks
                width: "100%",
                height: "100%",
                objectFit: "cover", // Ensures full coverage
              //  transform: "scale(1.4, 1)", // Scale width only
                transformOrigin: "center", // Keep it centered
              }}
              allowFullScreen={false} // No fullscreen option
            ></iframe>
          </div>
        ) : (
          // Regular Image
          <div className="relative w-full aspect-video rounded-md overflow-hidden">
            <Image
              fill
              className="object-cover"
              alt={title}
              src={imageUrl}
            />
          </div>
        )}

        {/* Course Info */}
        <div className="flex flex-col pt-2">
          <div className="text-lg md:text-base font-medium group-hover:text-yellow-500 transition line-clamp-2">
            {title}
          </div>
          <p className="text-xs text-muted-foreground">{category}</p>
        </div>
      </div>
    </Link>
  );
}

