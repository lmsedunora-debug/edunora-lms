"use client"
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import axios from "axios";
import { useRouter ,usePathname} from "next/navigation";

// Dynamically import QR Scanner to avoid SSR issues
//const QRScanner = dynamic(() => import("@/components/cards/qrScanCard"), { ssr: false });
import QRScanner from "@/components/cards/qrScanCard";
const TeacherLessonDashboard = () => {
  const [lesson, setLesson] = useState(null);
  const [lessonId, setLessonId] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  //const { lessonId } = router.query; // Get lessonId from URL

  const extractLastUrl = (fullUrl) => {
    const segments = fullUrl.split("/");
    return segments[segments.length - 1] || segments[segments.length - 2];
  };


  // Fetch the specific lesson details
  useEffect(() => {
    const lessonId = extractLastUrl(pathname);
    if(lessonId){
        setLessonId(lessonId);
      axios
        .get(`/api/lessons/getLessonById/${lessonId}`)
        .then((res) => {
          setLesson(res.data);
          setLoading(false);
        })
        .catch((err) => {
          setError("Failed to fetch lesson details.");
          setLoading(false);
        });
    }
    
  }, [pathname]);

  // Fetch students who attended the lesson
  const fetchAttendance = () => {
    const lessonId = extractLastUrl(pathname);
    if (lessonId) {
        setLessonId(lessonId);
      axios
        .get(`/api/attendance/getAttendanceByLesson/${lessonId}`)
        .then((res) => {
          setStudents(res.data);
        })
        .catch((err) => {
          setError("Failed to fetch attendance.");
        });
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [pathname]);

  return (
    <div className="p-6">
      {loading ? (
        <p>Loading lesson...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <>
          <h1 className="text-2xl font-bold mb-4">{lesson?.title} - Attendance</h1>

          {/* QR Scanner for Attendance */}
          <QRScanner lessonId={lessonId} onAttendanceMarked={fetchAttendance} />

          {/* Display List of Students Who Attended */}
          <h2 className="text-xl font-bold mt-6">Attendance List</h2>
          {students.length === 0 ? (
            <p>No students attended this lesson yet.</p>
          ) : (
            <ul className="space-y-2 mt-4">
              {students.map((record) => (
                <li key={record._id} className="border p-2 rounded">
                  <h3 className="text-lg font-semibold">{record.studentId.name}</h3>
                  <p>Parent Contact: {record.studentId.parentContact}</p>
                  <p>Email: {record.studentId.email}</p>
                  <p>Grade: {record.studentId.grade}</p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
};

export default TeacherLessonDashboard;
