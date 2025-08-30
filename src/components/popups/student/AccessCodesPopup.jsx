'use client'

import React, { useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

export default function AccessCodesPopup({ videoId, isOpen, setIsModalOpen }) {
  const [accessCode, setAccessCode] = useState("");
  const [cookies] = useCookies(["jwt"]);
  const token = cookies.jwt;
  const decodedJwt = jwtDecode(token);
  const studentId = decodedJwt.id;
  const router = useRouter();

  const [errorMassage, setErrorMassage] = useState("");

  if (!isOpen) return null; // Don't render the modal if it's not open

  const onClose = () => {
    setErrorMassage("");
    setAccessCode("");
    setIsModalOpen(false);
  };

  const onSubmit = async (accessCode) => {
    try {
      console.log('JWT Token:', token);
      console.log('Decoded JWT:', decodedJwt);
      console.log('Student ID from JWT:', studentId);
      console.log('Submitting access code:', { videoId, code: accessCode, studentId });
      
      // Validate the access code
      const validationResponse = await axios.post("/api/accessCode/validate", {
        videoId,
        code: accessCode,
        studentId,
      });

      console.log('Validation response:', validationResponse.data);

      if (validationResponse.data.isValid) {
        // Enroll the student in the course
        const enrollmentResponse = await axios.post("/api/enroll-student", {
          studentId,
          videosWatched: [
            {
              videoId,
              watchedAt: new Date().toISOString(),
            },
          ],
        });

        console.log('Enrollment response:', enrollmentResponse.data);

        // Redirect the user to the video page
        router.push(`/student/video/${videoId}`);
      } else {
        setErrorMassage(validationResponse.data.message || "Access Code Denied");
      }
    } catch (error) {
      console.error("Error during access code validation or enrollment:", error);
      console.error("Error response:", error.response?.data);
      setErrorMassage(error.response?.data?.message || "Access Code Denied");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Enter Access Code</h2>
        <input
          type="text"
          value={accessCode}
          onChange={(e) => setAccessCode(e.target.value)}
          placeholder="Enter your access code"
          className="w-full p-2 border rounded-lg mb-4"
        />
        {errorMassage ? (
          <h2 className="text-sm text-red-600 font-bold mt-2">{errorMassage}</h2>
        ) : null}
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={() => onSubmit(accessCode)}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-500"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
