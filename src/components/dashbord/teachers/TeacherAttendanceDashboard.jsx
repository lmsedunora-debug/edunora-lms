import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

const TeacherAttendanceDashboard = () => {
  const [lessons, setLessons] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cookies] = useCookies(["jwt"]);
  const token = cookies.jwt;
  const router = useRouter();

  // Decode JWT to get teacher ID
  let teacherId = "";
  if (token) {
    const decodedToken = jwtDecode(token);
    teacherId = decodedToken.id; // Assuming 'id' is in the token
  }

  // Fetch lessons by teacher ID
  useEffect(() => {
    if (teacherId) {
      axios
        .get(`/api/lessons/getLessonsByTeacher/${teacherId}`)
        .then((res) => {
          setLessons(res.data);
          setLoading(false);
        })
        .catch((err) => {
          setError("Failed to fetch lessons");
          setLoading(false);
        });
    }
  }, [teacherId]);

  // Register a new lesson
  const handleRegisterLesson = async (e) => {
    e.preventDefault();
    if (!title || !subject) return setError("Title and subject are required");

    try {
      const response = await axios.post("/api/lessons/createLesson", {
        title,
        subject,
        teacherId,
      });

      setLessons([...lessons, response.data.lesson]); // Update lesson list
      setTitle("");
      setSubject("");
    } catch (err) {
      setError("Error creating lesson");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Attendance Management</h1>

      {/* Lesson Registration Form */}
      <form onSubmit={handleRegisterLesson} className="mb-6">
        <input
          type="text"
          placeholder="Lesson Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Lesson
        </button>
      </form>

      {/* Error Message */}
      {error && <p className="text-red-500">{error}</p>}

      {/* Lessons List */}
      {loading ? (
        <p>Loading lessons...</p>
      ) : lessons.length === 0 ? (
        <p>No lessons found.</p>
      ) : (
        <ul className="space-y-2">
          {lessons.map((lesson) => (
            <li key={lesson._id} className="border p-2 rounded">
              <h2 className="text-lg font-semibold">{lesson.title}</h2>
              <p className="text-gray-600">Subject: {lesson.subject}</p>
              <p className="text-gray-500">Date: {new Date(lesson.date).toLocaleDateString()}</p>
              <a href={`/teacher/attendance/lesson/${lesson._id}`}>see lesson</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TeacherAttendanceDashboard;
