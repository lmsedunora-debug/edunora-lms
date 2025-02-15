"use client"
import { useEffect, useState } from "react";
import axios from "axios";

export default function StudentQR() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const studentId = "hellooo"

  useEffect(() => {
   //67af89ae75c0c029f82898e5
   //67afa5bb699709804ba5495c

    if (studentId) {
        axios.get(`/api/qrStudent/getStudentById/67afa5bb699709804ba5495c`)
        .then(function(response) {
            setStudent(response.data);
            setLoading(false);
          //console.log(response)
        }).catch(function(error) {
            setError("Student not found.");
            setLoading(false);
          
        });
    }
  }, [studentId]);

  if (loading) return <p>Loading QR Code...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Student QR Code</h2>
      <p>Name: {student.name}</p>
      <img src={student.qrCode} alt="Student QR Code" style={{ width: "200px", height: "200px" }} />
    </div>
  );
}
