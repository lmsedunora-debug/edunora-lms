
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

"use client";

import { useRef, useEffect, useState } from "react";
import jsQR from "jsqr";
import axios from "axios";

export default function QRScanner({ lessonId, onAttendanceMarked }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [error, setError] = useState("");
  const [scanned, setScanned] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);

  // Start Camera Function
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraActive(true);
    } catch (err) {
      setError("Camera access denied.");
    }
  };

  // Stop Camera Function
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      setCameraActive(false);
    }
  };

  // QR Code Scanner Function
  const scanQRCode = () => {
    if (!videoRef.current || !canvasRef.current || scanned || !cameraActive) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const scanFrame = () => {
      if (!cameraActive) return; // Stop scanning if camera is off

      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code) {
          handleScan(code.data);
          return;
        }
      }

      requestAnimationFrame(scanFrame);
    };

    scanFrame();
  };

  // Automatically start scanning when the camera is on
  useEffect(() => {
    if (cameraActive) {
      scanQRCode();
    }
  }, [cameraActive]);

  // Handle Scanned QR Code
  const handleScan = async (qrCodeData) => {
    if (scanned) return; // Prevent duplicate scans

    setScanned(true);

    try {
      const response = await axios.post("/api/attendance/markAttendance", {
        lessonId,
        qrCode: qrCodeData,
      });

      alert(response.data.message);
      onAttendanceMarked(); // Refresh attendance list
    } catch (err) {
      alert("Attendance marking failed.");
    } finally {
      setTimeout(() => setScanned(false), 2000); // Allow next scan after 2 seconds
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Scan Student QR Code</h2>

      {error && <p className="text-red-500">{error}</p>}

      <div className="flex gap-4 mt-4">
        {!cameraActive ? (
          <button onClick={startCamera} className="bg-green-500 text-white px-4 py-2 rounded">
            Start Camera
          </button>
        ) : (
          <button onClick={stopCamera} className="bg-red-500 text-white px-4 py-2 rounded">
            Stop Camera
          </button>
        )}
      </div>

      {cameraActive && (
        <div className="mt-4">
          <video ref={videoRef} autoPlay playsInline className="w-full h-auto border rounded"></video>
          <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
        </div>
      )}
    </div>
  );
}
