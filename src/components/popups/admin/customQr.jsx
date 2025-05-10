import { useEffect, useRef } from "react";
import QRCode from "qrcode";

const CustomQrCode = ({ value }) => {
  const canvasRef = useRef();

  useEffect(() => {
    if (canvasRef.current && value) {
      QRCode.toCanvas(canvasRef.current, value, {
        errorCorrectionLevel: "H",
        width: 100, // larger size for better scan
        margin: 1,
        color: {
          dark: "#ffffff",
          light: "#000000"
        }
      });
    }
  }, [value]);

  return <canvas ref={canvasRef} />;
};

export default CustomQrCode;
