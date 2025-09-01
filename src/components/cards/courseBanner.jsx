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
    <div className="w-full bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 p-8 rounded-xl shadow-xl text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        </div>
        
        <p className="mt-4 text-lg md:text-xl text-purple-100 max-w-3xl mx-auto leading-relaxed">
          {description}
        </p>
        
        <div className="mt-6 flex items-center justify-center space-x-4">
          <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
            <svg className="w-5 h-5 text-purple-200 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-md md:text-lg font-semibold">Instructor: {teacherName}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

