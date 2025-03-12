 "use client"
// import React from "react";
// import Link from "next/link";

// // Icons
// import * as CgIcons from "react-icons/cg";
// import * as BsIcons from "react-icons/bs";
// import * as BiIcons from "react-icons/bi";

// export default function CourseCard2({ title, category, driveFileId, id, duration }) {
//   const ProfileIcon = CgIcons["CgProfile"];
//   const BookIcon = BsIcons["BsBook"];
//   const ClockIcon = BiIcons["BiTimeFive"];

//   // Convert Google Drive File ID to Preview URL
//   const drivePreviewUrl = `https://drive.google.com/file/d/${driveFileId}/preview`;

//   return (
//     <Link href={`/${id}`}>
//       <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
//         {/* Google Drive Iframe */}
//         <div className="relative w-full aspect-video rounded-md overflow-hidden">
//           <iframe
//             src={drivePreviewUrl}
//             width="100%"
//             height="100%"
//             allowFullScreen
//             className="rounded-md"
//           ></iframe>
//         </div>

//         {/* Course Info */}
//         <div className="flex flex-col pt-2">
//           <div className="text-lg md:text-base font-medium group-hover:text-yellow-500 transition line-clamp-2">
//             {title}
//           </div>
//           <p className="text-xs text-muted-foreground">{category}</p>

//           {/* Duration */}
//           <div className="my-3 flex items-center gap-x-2 text-sm md:text-xs">
//             <div className="flex items-center gap-x-1 text-slate-500">
//               <ClockIcon size={23} />
//               <span>{duration}</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// // }
// import React from "react";
// import Link from "next/link";
// import * as BiIcons from "react-icons/bi";

// export default function CourseCard({ title, category, driveFileId, id, duration }) {
//   const ClockIcon = BiIcons["BiTimeFive"];

//   // Google Drive Embed Link
//   const driveEmbedUrl = `https://drive.google.com/file/d/${driveFileId}/preview`;

//   return (
//     <Link href={`/${id}`}>
//       <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
//         {/* Wrapper for the iframe (Fixes Aspect Ratio) */}
//         <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-200">
//           {/* Google Drive Iframe */}
//           <iframe
//             src={driveEmbedUrl}
//             className="absolute inset-0 w-full h-full"
//             style={{
//               border: "none",
//               pointerEvents: "none", // Disable clicks
//               transform: "scale(2.6)", // Zoom in to remove borders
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

//           {/* Duration */}
//           <div className="my-3 flex items-center gap-x-2 text-sm md:text-xs">
//             <div className="flex items-center gap-x-1 text-slate-500">
//               <ClockIcon size={23} />
//               <span>{duration}</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// }


import React from "react";
import Link from "next/link";
import * as BiIcons from "react-icons/bi";

export default function CourseCard({ title, category, driveFileId, id, duration }) {
  const ClockIcon = BiIcons["BiTimeFive"];

  // Google Drive Embed Link
  const driveEmbedUrl = `https://drive.google.com/file/d/${driveFileId}/preview`;

  return (
    <Link href={`/${id}`}>
      <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
        {/* Wrapper for the iframe (Fixes Aspect Ratio) */}
        <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-200">
          {/* Google Drive Iframe */}
          <iframe
            src={driveEmbedUrl}
            className="absolute inset-0 w-full h-full"
            style={{
              border: "none",
              pointerEvents: "none", // Disable clicks
              width: "100%",
              height: "100%",
              objectFit: "cover", // Ensures full coverage
              transform: "scale(1.4, 1)", // Scale width only (1.4x), keep height the same
              transformOrigin: "center", // Keep it centered
            }}
            allowFullScreen={false} // No fullscreen option
          ></iframe>
        </div>

        {/* Course Info */}
        <div className="flex flex-col pt-2">
          <div className="text-lg md:text-base font-medium group-hover:text-yellow-500 transition line-clamp-2">
            {title}
          </div>
          <p className="text-xs text-muted-foreground">{category}</p>

          {/* Duration */}
          <div className="my-3 flex items-center gap-x-2 text-sm md:text-xs">
            <div className="flex items-center gap-x-1 text-slate-500">
              <ClockIcon size={23} />
              <span>{duration}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

