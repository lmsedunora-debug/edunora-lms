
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


// works welllllll
// need only to restart camera 

// "use client";

// import { useRef, useEffect, useState } from "react";
// import jsQR from "jsqr";
// import axios from "axios";

// export default function QRScanner({ lessonId, onAttendanceMarked }) {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [error, setError] = useState("");
//   const [stream, setStream] = useState(null);
//   const [numberApi, setNumberApi] = useState(0);
//   const [numberActualApi, setNumberActualApi] = useState(0);
//   const scanningRef = useRef(false);
//   const scanCooldownRef = useRef(false);
//   const scannedStudentsRef = useRef(new Set()); // Store scanned QR codes

//   const startCamera = async () => {
//     try {
//       const videoStream = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode: "environment" },
//       });
//       setStream(videoStream);
//       if (videoRef.current) {
//         videoRef.current.srcObject = videoStream;
//       }
//       scanningRef.current = true;
//       setError(""); // ✅ Reset error when scanning starts
//       scanQRCode();
//     } catch (err) {
//       setError("Camera access denied.");
//     }
//   };

//   const stopCamera = () => {
//     if (stream) {
//       stream.getTracks().forEach((track) => track.stop());
//       setStream(null);
//     }
//     scanningRef.current = false;
//   };

//   const scanQRCode = () => {
//     if (!videoRef.current || !canvasRef.current || !scanningRef.current) return;

//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");

//     if (video.readyState === video.HAVE_ENOUGH_DATA) {
//       canvas.width = video.videoWidth;
//       canvas.height = video.videoHeight;
//       ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
//       const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//       const code = jsQR(imageData.data, imageData.width, imageData.height);

//       if (code && !scannedStudentsRef.current.has(code.data) && !scanCooldownRef.current) {
//         scanCooldownRef.current = true;
//         handleScan(code.data);

//         setTimeout(() => {
//           scanCooldownRef.current = false;
//         }, 2000); // 2 seconds delay before next scan
//       }
//     }

//     if (scanningRef.current) {
//       requestAnimationFrame(scanQRCode);
//     }
//   };

//   const handleScan = async (qrCodeData) => {
//     setNumberApi((prev) => prev + 1);

//     if (scannedStudentsRef.current.has(qrCodeData)) return; // ✅ Properly prevent duplicate calls

//     try {
//       scannedStudentsRef.current.add(qrCodeData); // ✅ Add to Set in ref (no re-renders)
//       setNumberActualApi((prev) => prev + 1);

//       const response = await axios.post("/api/attendance/markAttendance", {
//         lessonId,
//         qrCode: qrCodeData,
//       });

//       alert(response.data.message);
//       onAttendanceMarked();
//     } catch (err) {
//       setError("Attendance marking failed.");
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-bold">Scan Student QR Code</h2>
//       {error && <p className="text-red-500">{error}</p>}
//       <p>Total Scans Attempted: {numberApi}</p>
//       <p>Actual API Calls: {numberActualApi}</p>
//       <video ref={videoRef} autoPlay playsInline className="w-full mt-2 h-auto"></video>
//       <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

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




// "use client";

// import { useRef, useEffect, useState } from "react";
// import jsQR from "jsqr";
// import axios from "axios";

// export default function QRScanner({ lessonId, onAttendanceMarked }) {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [error, setError] = useState("");
//   const [stream, setStream] = useState(null);
//   const [numberApi, setNumberApi] = useState(0);
//   const [numberActualApi, setNumberActualApi] = useState(0);
//   const scanningRef = useRef(false);
//   const scanCooldownRef = useRef(false);
//   const scannedStudentsRef = useRef(new Set());

//   const startCamera = async () => {
//     try {
//       const videoStream = await navigator.mediaDevices.getUserMedia({
//         video: { 
//         facingMode: "environment" ,
//         width: { ideal: 1280 },
//         height: { ideal: 720 },
//       },
//       });
//       setStream(videoStream);
//       if (videoRef.current) {
//         videoRef.current.srcObject = videoStream;
//       }
//       scanningRef.current = true;
//       // setError(""); // ✅ Reset error when scanning starts
//       scanQRCode();
//     } catch (err) {
//       setError("Camera access denied.");
//     }
//   };

//   const stopCamera = () => {
//     if (stream) {
//       stream.getTracks().forEach((track) => track.stop());
//       setStream(null);
//     }
//     scanningRef.current = false;
//   };

//   const restartCamera = async () => {
//     stopCamera();
//     setTimeout(startCamera, 500); // ✅ Restart camera after 500ms delay
//   };

//   const scanQRCode = () => {
//     if (!videoRef.current || !canvasRef.current || !scanningRef.current) return;

//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");

//     if (video.readyState === video.HAVE_ENOUGH_DATA) {
//       canvas.width = video.videoWidth;
//       canvas.height = video.videoHeight;
//       ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
//       const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//       //alert("image data is : " + imageData.data ); 
//       const code = jsQR(imageData.data, imageData.width, imageData.height);
//       if (code) {
//         //console.log("✅ Code found:", code.data);
//         alert("image code is : " + code.data);
//       } else {
//         alert("❌ No code detected");
//       }
//       if (code && !scannedStudentsRef.current.has(code.data) && !scanCooldownRef.current) {
//         scanCooldownRef.current = true;
//         handleScan(code.data);

//         setTimeout(() => {
//           scanCooldownRef.current = false;
//         }, 2000);
//       }
//     }

//     if (scanningRef.current) {
//       requestAnimationFrame(scanQRCode);
//     }
//   };

//   const handleScan = async (qrCodeData) => {
//     setNumberApi((prev) => prev + 1);
//     alert(qrCodeData + " the alert is ");
//     if (scannedStudentsRef.current.has(qrCodeData)) return;
    

//     try {
//       scannedStudentsRef.current.add(qrCodeData);
//       setNumberActualApi((prev) => prev + 1);

//       const response = await axios.post("/api/attendance/markAttendance", {
//         lessonId,
//         qrCode: qrCodeData,
//       });

//       alert(response.data.message);
//       onAttendanceMarked();
//     } catch (err) {
//       setError("Attendance marking failed." + err );
//     } finally {
//       restartCamera(); // ✅ Restart camera after API call (success or failure)
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-bold">Scan Student QR Code</h2>
//       {error && <p className="text-red-500">{error}</p>}
//       <p>Total Scans Attempted: {numberApi}</p>
//       <p>Actual API Calls: {numberActualApi}</p>
//       <video ref={videoRef} autoPlay playsInline className="w-full mt-2 h-auto"></video>
//       <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

//       <div className="mt-4 flex gap-4">
//         <button
//           onClick={startCamera}
//           className="px-4 py-2 rounded-md bg-yellow-500 hover:bg-yellow-600 text-white "
//         >
//           Start Camera
//         </button>
//         <button
//           onClick={stopCamera}
//           className="px-4 py-2 rounded-md bg-red-500 hover:bg-red-600 text-white "
//         >
//           Stop Camera
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import axios from "axios";

export default function QRScanner({ lessonId, onAttendanceMarked }) {
  const scannerRef = useRef(null);
  const html5QrCodeRef = useRef(null);
  const [error, setError] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [numberApi, setNumberApi] = useState(0);
  const [numberActualApi, setNumberActualApi] = useState(0);
  const scanCooldownRef = useRef(false);
  const scannedStudentsRef = useRef(new Set());

  const startCamera = async () => {
    try {
      setError("");
      const config = {
        fps: 10,
        qrbox: { width: 300, height: 300 },
        aspectRatio: 1.0,
      };

      html5QrCodeRef.current = new Html5Qrcode("reader");

      await html5QrCodeRef.current.start(
        { facingMode: "environment" },
        config,
        async (decodedText) => {
          handleScan(decodedText);
        },
        (errorMessage) => {
          // You can optionally log or ignore scan errors
        }
      );

      setStreaming(true);
    } catch (err) {
      setError("Camera access denied or failed to start.");
    }
  };

  const stopCamera = async () => {
    if (html5QrCodeRef.current) {
      await html5QrCodeRef.current.stop();
      await html5QrCodeRef.current.clear();
      html5QrCodeRef.current = null;
    }
    setStreaming(false);
  };

  const restartCamera = () => {
    stopCamera().then(() => {
      setTimeout(startCamera, 500);
    });
  };

  const handleScan = async (qrCodeData) => {
    if (scannedStudentsRef.current.has(qrCodeData) || scanCooldownRef.current) return;

    setNumberApi((prev) => prev + 1);
    scanCooldownRef.current = true;

    try {
      scannedStudentsRef.current.add(qrCodeData);
      setNumberActualApi((prev) => prev + 1);

      const response = await axios.post("/api/attendance/markAttendance", {
        lessonId,
        qrCode: qrCodeData,
      });

      alert(response.data.message);
      onAttendanceMarked();
    } catch (err) {
      setError("Attendance marking failed: " + err.message);
    } finally {
      setTimeout(() => {
        scanCooldownRef.current = false;
      }, 2000);
      restartCamera();
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold">Scan Student QR Code</h2>
      {error && <p className="text-red-500">{error}</p>}
      <p>Total Scans Attempted: {numberApi}</p>
      <p>Actual API Calls: {numberActualApi}</p>

      <div
        id="reader"
        ref={scannerRef}
        style={{ width: "100%", height: "300px" }}
        className="mt-2"
      ></div>

      <div className="mt-4 flex gap-4">
        <button
          onClick={startCamera}
          className="px-4 py-2 rounded-md bg-yellow-500 hover:bg-yellow-600 text-white"
        >
          Start Camera
        </button>
        <button
          onClick={stopCamera}
          className="px-4 py-2 rounded-md bg-red-500 hover:bg-red-600 text-white"
        >
          Stop Camera
        </button>
      </div>
    </div>
  );
}
