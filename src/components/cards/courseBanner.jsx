// import React from "react";

// export default function CourseBanner({ title, description, teacherName, bannerImageUrl }) {
//   return (
//     <div className="w-full rounded-lg shadow-md overflow-hidden">
//       {/* Banner Image */}
//       <img
//         src={bannerImageUrl}
//         alt={title}
//         className="w-full h-64 object-cover"
//       />

//       {/* Banner Content */}
//       <div className="p-6">
//         <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
//         <p className="mt-2 text-gray-600">{description}</p>
//         <p className="mt-4 text-gray-700 font-semibold">Instructor: {teacherName}</p>
//       </div>
//     </div>
//   );
// // }
// import React from "react";

// export default function CourseBanner({ title, description, teacherName, bannerImageUrl }) {
  
//   const extractDriveFileId = (url) => {
//     const match = url.match(/\/d\/([a-zA-Z0-9_-]+)\//);
//     return match ? match[1] : null;
//   };

//   // Extract Google Drive file ID
//   const driveFileId = extractDriveFileId(bannerImageUrl);
//   const driveEmbedUrl = driveFileId
//     ? `https://drive.google.com/file/d/${driveFileId}/preview`
//     : null;
  
  
//   return (
//     <div className="flex flex-col md:flex-row items-center md:items-stretch w-full  overflow-hidden">
//       {/* Left: Banner Image */}
//       {/* <div className="w-full md:w-1/2 h-64 md:h-auto">
//         <img
//           src={bannerImageUrl}
//           alt={title}
//           className="w-full h-full object-cover"
//         />
//       </div> */}
//       {driveEmbedUrl ? (
//           // Google Drive Iframe
//           <div className="w-full md:w-1/2 h-64 md:h-auto">
//            <iframe
//             src={driveEmbedUrl}
//             className="w-full h-full"
//             style={{
//               border: "none",
//               width: "100%",
//               height: "100%",
//               display: "block",
//               background: "transparent",
//               //transform: "scale(1.5)", // Increase size without black bars
//               transformOrigin: "center",
//             }}
//             allowFullScreen={false}
//           ></iframe>
//         </div>
//         ) : (
//           // Regular Image
//           <div className="w-full md:w-1/2 h-64 md:h-auto">
//         <img
//           src={bannerImageUrl}
//           alt={title}
//           className="w-full h-full object-cover"
//         />
//       </div>
//         )}



//       {/* Right: Content */}
//       <div className="flex flex-col justify-center p-6 md:w-1/2">
//         <h1 className="text-2xl md:text-4xl font-bold text-yellow-500">{title}</h1>
//         <p className="mt-4 text-yellow-500 text-sm md:text-base">{description}</p>
//         <p className="mt-6 text-yellow-500 font-semibold text-sm md:text-lg">
//           Instructor: {teacherName}
//         </p>
//       </div>
//     </div>
//   );
// }


import React from "react";

export default function CourseBanner({ title, description, teacherName }) {
  return (
    <div className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 p-8 rounded-lg shadow-lg text-white text-center">
      <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
      <p className="mt-2 text-lg md:text-xl">{description}</p>
      <p className="mt-4 text-md md:text-lg font-semibold">Instructor: {teacherName}</p>
    </div>
  );
}

