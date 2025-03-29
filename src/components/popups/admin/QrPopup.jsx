import React from "react";
import { IoClose } from "react-icons/io5"; // Close icon
import { QRCodeSVG } from "qrcode.react";


const QrPopup = ({ student, onClose }) => {
  if (!student?.qrUrl) {
    return <p>QR Code not available</p>;
  }
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      {/* Close Button */}
      <button
        className="absolute top-4 right-4 text-gray-600 hover:text-black text-3xl"
        onClick={onClose}
      >
        <IoClose />
      </button>

      {/* QR Code Display */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
      <QRCodeSVG value={student.qrUrl} size={180} />
      {/* <img src={student.qrCode} alt="Student QR Code" style={{ width: "200px", height: "200px" }} />
      */}
      </div>
    </div>
  );
};

export default QrPopup;
