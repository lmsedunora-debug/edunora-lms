
// import React from "react";
// import { IoClose } from "react-icons/io5";
// import { QRCodeSVG } from "qrcode.react";

// const QrPopup = ({ student, onClose }) => {
//   if (!student?.qrUrl || !student?.name) {
//     return <p className="text-center text-gray-500">QR Code not available</p>;
//   }

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black z-50">
//       {/* Close Button */}
//       <button className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300" onClick={onClose}>
//         <IoClose />
//       </button>

//       {/* Card with Background Image */}
//       <div
//         className="relative w-[500px] h-[300px] bg-cover bg-center rounded-lg shadow-lg overflow-hidden"
//         style={{ backgroundImage: `url(${"/images/studentCard.jpeg"})` }}
//       >
//         {/* Student Name - Adjusted for better fit */}
//         <div
//           className="absolute right-[150px] top-[130px] transform rotate-[-50deg]"
//           style={{
//             width: "150px",
//             height: "40px",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center"
//           }}
//         >
//           <p 
//             className="text-white font-bold text-center"
//             style={{
//               fontSize: "1.2rem",
//               transform: "scale(1, 0.9)", // Slightly compress vertically
//               whiteSpace: "nowrap",
//               overflow: "hidden",
//               textOverflow: "ellipsis",
//               maxWidth: "100%",
//               lineHeight: "1",
//               letterSpacing: "-0.5px" // Adjust if needed
//             }}
//           >
//             {student.name}
//           </p>
//         </div>

//         {/* QR Code */}
//         <div className="absolute right-[0.6rem] bottom-[7.45rem]">
//           <QRCodeSVG value={student.qrUrl} size={70} bgColor="#000" fgColor="#fff" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default QrPopup;




// import React from "react";
// import { IoClose } from "react-icons/io5";
// import { QRCodeSVG } from "qrcode.react";

// const QrPopup = ({ student, onClose }) => {
//   if (!student?.qrUrl || !student?.name) {
//     return <p className="text-center text-gray-500">QR Code not available</p>;
//   }

//   // Function to calculate dynamic font size based on name length
//   const getFontSize = (name) => {
//     if (!name) return "1.2rem";
//     if (name.length <= 5) return "1.3rem";
//     if (name.length <= 10) return "1.15rem";
//     if (name.length <= 15) return "0.9rem";
//     return "0.8rem";
//   };

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black z-50">
//       {/* Close Button */}
//       <button className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300" onClick={onClose}>
//         <IoClose />
//       </button>

//       {/* Card with Background Image */}
//       <div
//         className="relative w-[500px] h-[300px] bg-cover bg-center rounded-lg shadow-lg overflow-hidden"
//         style={{ backgroundImage: `url(${"/images/studentCard.jpeg"})` }}
//       >
//         {/* Student Name - Precise positioning */}
//         <div
//           className="absolute right-[155px] top-[220px] transform rotate-[-50deg] origin-top-left"
//           style={{
//             width: "160px",
//             height: "35px",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center"
//           }}
//         >
//           <p 
//             className="text-white font-bold text-center uppercase tracking-tight"
//             style={{
//               fontSize: getFontSize(student.name),
//               transform: "scale(1, 0.85)", // Vertical compression
//               whiteSpace: "nowrap",
//               overflow: "hidden",
//               textOverflow: "clip", // Changed from ellipsis to clip
//               maxWidth: "100%",
//               lineHeight: "1",
//               letterSpacing: "-0.5px",
//               textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
//               padding: "0 5px"
//             }}
//           >
//             {student.name}
//           </p>
//         </div>

//         {/* QR Code */}
//         <div className="absolute right-[0.6rem] bottom-[7.45rem]">
//           <QRCodeSVG 
//             value={student.qrUrl} 
//             size={70} 
//             bgColor="#000" 
//             fgColor="#fff" 
//             level="H" // Higher error correction
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default QrPopup;


import React from "react";
import { IoClose } from "react-icons/io5";
import { QRCodeSVG } from "qrcode.react";

const QrPopup = ({ student, onClose }) => {
  if (!student?.qrUrl || !student?.name) {
    return <p className="text-center text-gray-500">QR Code not available</p>;
  }

  // Calculate style parameters based on name length
  const getTextStyles = (name) => {
    const baseStyles = {
      fontSize: "1.3rem",
      rotate: "-50deg",
      right: "155px",
      top: "135px",
      scale: "1, 0.85",
      letterSpacing: "-0.5px",
      width: "160px"
    };

    const length = name?.length || 0;
    
    if (length <= 8) { // Short names (e.g., "sief3")
      return {
        fontSize: "1.3rem",
        rotate: "-50deg",
        right: "140px",
        top: "200px",
        scale: "1, 0.85",
        letterSpacing: "-0.5px",
        width: "160px",
        fontSize: "1.4rem",
        scale: "1, 0.9"
      };
    }

    if (length <= 12) { // Medium names
      return {
        rotate: "-48deg",
        scale: "1, 0.85",
        letterSpacing: "-0.5px",
        width: "160px",
        fontSize: "1.2rem",
        right: "140px",
        top: "200px",
        scale: "1, 0.88"
      };
    }

    if (length <= 16) { // Longer names
      return {
        rotate: "-48.5deg",
        letterSpacing: "-0.5px",
        width: "160px",
        fontSize: "1.1rem",
        top: "195px",
        right: "130px",
        scale: "1, 0.82",
        letterSpacing: "-0.7px",
        width: "165px"
      };
    }

    // Very long names (e.g., "seif eldin amir")
    return {
      rotate: "-48deg",
      letterSpacing: "-0.5px",
      fontSize: "0.85rem",
      top: "190px",
      right: "70px",
      scale: "0.95, 0.78",
      letterSpacing: "-1px",
      width: "220px"
    };
  };

  const textStyles = getTextStyles(student.name);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black z-50">
      <button className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300" onClick={onClose}>
        <IoClose />
      </button>

      <div
        className="relative w-[500px] h-[300px] bg-cover bg-center rounded-lg shadow-lg overflow-hidden"
        style={{ backgroundImage: `url(${"/images/studentCard.jpeg"})` }}
      >
        <div
          className="absolute transform origin-top-left"
          style={{
            right: textStyles.right,
            top: textStyles.top,
            rotate: textStyles.rotate,
            width: textStyles.width,
            height: "35px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <p 
            className="text-white font-bold text-center uppercase tracking-tight"
            style={{
              fontSize: textStyles.fontSize,
              transform: `scale(${textStyles.scale})`,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "clip",
              maxWidth: "100%",
              lineHeight: "1",
              letterSpacing: textStyles.letterSpacing,
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
              padding: "0 5px"
            }}
          >
            {student.name}
          </p>
        </div>

        <div className="absolute right-[0.6rem] bottom-[7.45rem]">
          <QRCodeSVG 
            value={student.qrUrl} 
            size={65} 
            bgColor="#000" 
            fgColor="#fff" 
            level="H"
          />
        </div>
      </div>
    </div>
  );
};

export default QrPopup;