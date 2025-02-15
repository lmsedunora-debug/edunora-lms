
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


// // the below is working fine but the camra video stops when scanning a qr code 
// // needing it to stop and then start the camera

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
  const [scannedStudents, setScannedStudents] = useState([]); // Track scanned students
  const [stream, setStream] = useState(null);
  const [numberApi, setNumberApi] = useState(0);
  const [numberActualApi, setNumberActualApi] = useState(0);

  const scanningRef = useRef(false); // Control scanning state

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
      setError("");
      scanQRCode(); // Start scanning loop
    } catch (err) {
      setError("Camera access denied.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    scanningRef.current = false; // Stop scanning loop
    //setScannedStudents([]); // Clear scanned students on stop
  };

  const restartCamera = () => {
    stopCamera();
    // setTimeout(() => {
    //   startCamera();
    // }, 500); // Small delay to ensure proper restart
    startCamera();
  };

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

      if (code && !scannedStudents.includes(code.data)) {
        handleScan(code.data);
      }
    }

    if (scanningRef.current) {
      requestAnimationFrame(scanQRCode); // Continue scanning
    }
  };

  const handleScan = async (qrCodeData) => {
    // setNumberApi((prev) => prev + 1);

    // // Prevent duplicate API calls
    // if (scannedStudents.includes(qrCodeData)) return;

    // // Add student to prevent multiple scans
    // setScannedStudents((prev) => [...prev, qrCodeData]);

    setNumberApi((prev )=> prev +1 );
    if(qrCodeData && scannedStudents.includes(qrCodeData)) return;

    try {
     // setNumberActualApi((prev) => prev + 1);
      setScannedStudents((prev) => [...prev, qrCodeData]); // Add student to prevent duplicate API calls
      setNumberActualApi((prev )=> prev +1 );
      const response = await axios.post("/api/attendance/markAttendance", {
        lessonId,
        qrCode: qrCodeData,
      });

      alert(response.data.message);
      onAttendanceMarked();
      restartCamera(); // Restart the camera after a successful scan
    } catch (err) {
      setError("Attendance marking failed.");
      restartCamera(); // Restart even after an error
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Scan Student QR Code</h2>
      {error && <p className="text-red-500">{error}</p>}
      <p>Total Scans Attempted: {numberApi}</p>
      <p>Actual API Calls: {numberActualApi}</p>
      <video ref={videoRef} autoPlay playsInline className="w-full mt-2 h-auto"></video>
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

