
// "use client";

// import { useRef, useEffect, useState } from "react";
// import jsQR from "jsqr";
// import axios from "axios";

// export default function QRScanner({ lessonId, onAttendanceMarked }) {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [error, setError] = useState("");
//   const [scanned, setScanned] = useState(false); // Prevent duplicate scans

//   useEffect(() => {
//     if (!lessonId) return;

//     const startCamera = async () => {
//       try {
//         const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//         }
//       } catch (err) {
//         setError("Camera access denied.");
//       }
//     };

//     startCamera();
//   }, [lessonId]);

//   useEffect(() => {
//     const scanQRCode = () => {
//       if (!videoRef.current || !canvasRef.current || scanned) return; // Stop scanning if already scanned

//       const video = videoRef.current;
//       const canvas = canvasRef.current;
//       const ctx = canvas.getContext("2d");

//       if (video.readyState === video.HAVE_ENOUGH_DATA) {
//         canvas.width = video.videoWidth;
//         canvas.height = video.videoHeight;
//         ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
//         const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//         const code = jsQR(imageData.data, imageData.width, imageData.height);

//         if (code) {
//           setScanned(true); // Prevent duplicate scans
//           handleScan(code.data);
//         }
//       }

//       requestAnimationFrame(scanQRCode);
//     };

//     scanQRCode();
//   }, [scanned]);

//   const handleScan = async (qrCodeData) => {
//     try {
//       const response = await axios.post("/api/attendance/markAttendance", {
//         lessonId,
//         qrCode: qrCodeData,
//       });

//       alert(response.data.message);
//       onAttendanceMarked(); // Refresh attendance list

//       // Allow scanning the next student after 2 seconds
//       setScanned(false)
//       ///setTimeout(() => setScanned(false), 2000);
//     } catch (err) {
//       //setError("Attendance marking failed.");
//       setScanned(false)
//       //setTimeout(() => setScanned(false), 2000); // Allow retry after 2 seconds
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-bold">Scan Student QR Code</h2>
//       {error && <p className="text-red-500">{error}</p>}
//       <video ref={videoRef} autoPlay playsInline className="w-full h-auto"></video>
//       <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
//     </div>
//   );
// }


// the below is working fine but the camra video stops when scanning a qr code 
// needing it to stop and then start the camera

// "use client";

// import { useRef, useEffect, useState } from "react";
// import jsQR from "jsqr";
// import axios from "axios";

// export default function QRScanner({ lessonId, onAttendanceMarked }) {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [error, setError] = useState("");
//   const [scanned, setScanned] = useState(false); // Prevent duplicate scans
//   const [stream, setStream] = useState(null);

//   const startCamera = async () => {
//     try {
//       const videoStream = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode: "environment" },
//       });
//       setStream(videoStream);
//       if (videoRef.current) {
//         videoRef.current.srcObject = videoStream;
//       }
//     } catch (err) {
//       setError("Camera access denied.");
//     }
//   };

//   const stopCamera = () => {
//     if (stream) {
//       stream.getTracks().forEach((track) => track.stop());
//       setStream(null);
//     }
//   };

//   useEffect(() => {
//     if (!lessonId || !stream) return;

//     const scanQRCode = () => {
//       if (!videoRef.current || !canvasRef.current || scanned) return; // Stop scanning if already scanned

//       const video = videoRef.current;
//       const canvas = canvasRef.current;
//       const ctx = canvas.getContext("2d");

//       if (video.readyState === video.HAVE_ENOUGH_DATA) {
//         canvas.width = video.videoWidth;
//         canvas.height = video.videoHeight;
//         ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
//         const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//         const code = jsQR(imageData.data, imageData.width, imageData.height);

//         if (code) {
//           setScanned(true); // Prevent duplicate scans
//           handleScan(code.data);
//         }
//       }

//       requestAnimationFrame(scanQRCode);
//     };

//     scanQRCode();
//   }, [scanned, stream]);

//   const handleScan = async (qrCodeData) => {
//     try {
//       const response = await axios.post("/api/attendance/markAttendance", {
//         lessonId,
//         qrCode: qrCodeData,
//       });

//       alert(response.data.message);
//       onAttendanceMarked(); // Refresh attendance list

//       setScanned(false);
//     } catch (err) {
//       setScanned(false);
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-bold">Scan Student QR Code</h2>
//       {error && <p className="text-red-500">{error}</p>}
//       <video ref={videoRef} autoPlay playsInline className="w-full h-auto"></video>
//       <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
      
//       {/* Start and Stop Camera Buttons */}
//       <div className="mt-4 flex gap-4">
//         <button
//           onClick={startCamera}
//           className="px-4 py-2 bg-green-500 text-white rounded"
//         >
//           Start Camera
//         </button>
//         <button
//           onClick={stopCamera}
//           className="px-4 py-2 bg-red-500 text-white rounded"
//         >
//           Stop Camera
//         </button>
//       </div>
//     </div>
//   );
// }
"use client";

import { useRef, useEffect, useState } from "react";
import jsQR from "jsqr";
import axios from "axios";

export default function QRScanner({ lessonId, onAttendanceMarked }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [error, setError] = useState("");
  const [stream, setStream] = useState(null);
  const [scannedStudents, setScannedStudents] = useState([]);
  const isProcessingRef = useRef(false);
  const scanningRef = useRef(false);

  // Start Camera
  const startCamera = async () => {
    try {
      const videoStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });

      setStream(videoStream);
      if (videoRef.current) {
        videoRef.current.srcObject = videoStream;
      }

      scanningRef.current = true; // Enable scanning
      requestAnimationFrame(scanQRCode);
    } catch (err) {
      setError("Camera access denied.");
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    scanningRef.current = false; // Stop scanning
    setScannedStudents([]); // Reset scanned students
  };

  // QR Code Scanning Function
  const scanQRCode = () => {
    if (!videoRef.current || !canvasRef.current || !scanningRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);

      if (code && !scannedStudents.includes(code.data) && !isProcessingRef.current) {
        isProcessingRef.current = true;
        handleScan(code.data);
      }
    }

    requestAnimationFrame(scanQRCode); // Keep scanning while scanningRef is true
  };

  // Handle QR Scan API Call
  const handleScan = async (qrCodeData) => {
    if (scannedStudents.includes(qrCodeData)) return; // Prevent duplicate scans
    try {
      const response = await axios.post("/api/attendance/markAttendance", {
        lessonId,
        qrCode: qrCodeData,
      });

      alert(response.data.message);
      onAttendanceMarked();

      setScannedStudents((prev) =>
      prev.includes(qrCodeData) ? prev : [...prev, qrCodeData]
    );
    } catch (err) {
      if (err.response && err.response.status === 400) {
        alert("Student is already registered for this lesson.");
      } else {
        alert("Attendance marking failed.");
      }
    } finally {
      setTimeout(() => {
        isProcessingRef.current = false; // Allow next scan after a short delay
      }, 1000);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Scan Student QR Code</h2>
      {error && <p className="text-red-500">{error}</p>}
      <video ref={videoRef} autoPlay playsInline className="w-full h-auto"></video>
      <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

      {/* Start and Stop Camera Buttons */}
      <div className="mt-4 flex gap-4">
        <button
          onClick={startCamera}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Start Camera
        </button>
        <button
          onClick={stopCamera}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Stop Camera
        </button>
      </div>
    </div>
  );
}
