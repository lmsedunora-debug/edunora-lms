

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
//       setTimeout(() => setScanned(false), 2000);
//     } catch (err) {
//       setError("Attendance marking failed.");
//       setTimeout(() => setScanned(false), 2000); // Allow retry after 2 seconds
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


"use client";

import { useRef, useEffect, useState } from "react";
import jsQR from "jsqr";
import axios from "axios";

export default function QRScanner({ lessonId, onAttendanceMarked }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [error, setError] = useState("");
  const [scanned, setScanned] = useState(false); // Prevent duplicate scans

  useEffect(() => {
    if (!lessonId) return;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError("Camera access denied.");
      }
    };

    startCamera();
  }, [lessonId]);

  useEffect(() => {
    const scanQRCode = () => {
      if (!videoRef.current || !canvasRef.current || scanned) return; // Stop scanning if already scanned

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code) {
          setScanned(true); // Mark as scanned before calling handleScan
          handleScan(code.data);
        }
      }

      requestAnimationFrame(scanQRCode);
    };

    const animationFrame = requestAnimationFrame(scanQRCode);

    return () => cancelAnimationFrame(animationFrame); // Clean up
  }, [scanned]);

  const handleScan = async (qrCodeData) => {
    try {
      const response = await axios.post("/api/attendance/markAttendance", {
        lessonId,
        qrCode: qrCodeData,
      });

      alert(response.data.message);
      onAttendanceMarked(); // Refresh attendance list

      // Allow scanning the next student after 2 seconds
      setTimeout(() => setScanned(false), 2000);
    } catch (err) {
      setError("Attendance marking failed.");
      setTimeout(() => setScanned(false), 2000); // Allow retry after 2 seconds
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Scan Student QR Code</h2>
      {error && <p className="text-red-500">{error}</p>}
      <video ref={videoRef} autoPlay playsInline className="w-full h-auto"></video>
      <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
    </div>
  );
}

