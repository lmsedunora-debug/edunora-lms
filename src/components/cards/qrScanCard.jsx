"use client"
import { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import axios from "axios";

export default function QRScanner({ lessonId, onAttendanceMarked }) {
  const scannerRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!lessonId) return;

    const scanner = new Html5QrcodeScanner("qr-reader", {
      fps: 10, // Frames per second
      qrbox: 250, // QR code scanner box size
    });

    scanner.render(
      async (decodedText) => {
        try {
          const response = await axios.post("/api/attendance/markAttendance", {
            lessonId,
            qrCode: decodedText, // Scanned QR Code contains student ID or link
          });

          alert(response.data.message);
          onAttendanceMarked(); // Refresh the attendance list
        } catch (err) {
          setError("Attendance marking failed.");
        }
      },
      (err) => {
        console.error(err);
        setError("Error scanning QR code.");
      }
    );

    scannerRef.current = scanner;

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, [lessonId]);

  return (
    <div>
      <h2 className="text-xl font-bold">Scan Student QR Code</h2>
      <div id="qr-reader" className="mt-4"></div>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
