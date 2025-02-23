// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useCookies } from "react-cookie";
// import { useRouter } from "next/navigation";
// import { jwtDecode } from "jwt-decode";

// const TeacherAttendanceDashboard = () => {
//   const [lessons, setLessons] = useState([]);
//   const [title, setTitle] = useState("");
//   const [subject, setSubject] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [cookies] = useCookies(["jwt"]);
//   const token = cookies.jwt;
//   const router = useRouter();

//   // Decode JWT to get teacher ID
//   let teacherId = "";
//   if (token) {
//     const decodedToken = jwtDecode(token);
//     teacherId = decodedToken.id; // Assuming 'id' is in the token
//   }

//   // Fetch lessons by teacher ID
//   useEffect(() => {
//     if (teacherId) {
//       axios
//         .get(`/api/lessons/getLessonsByTeacher/${teacherId}`)
//         .then((res) => {
//           setLessons(res.data);
//           setLoading(false);
//         })
//         .catch((err) => {
//           setError("Failed to fetch lessons");
//           setLoading(false);
//         });
//     }
//   }, [teacherId]);

//   // Register a new lesson
//   const handleRegisterLesson = async (e) => {
//     e.preventDefault();
//     if (!title || !subject) return setError("Title and subject are required");

//     try {
//       const response = await axios.post("/api/lessons/createLesson", {
//         title,
//         subject,
//         teacherId,
//       });

//       setLessons([...lessons, response.data.lesson]); // Update lesson list
//       setTitle("");
//       setSubject("");
//     } catch (err) {
//       setError("Error creating lesson");
//     }
//   };

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//   <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">📚 Attendance Management</h1>

//   {/* Lesson Registration Form */}
//   <div className="bg-white shadow-md rounded-lg p-6 mb-6">
//     <h2 className="text-xl font-semibold text-gray-700 mb-4">Create a New Lesson</h2>
//     <form onSubmit={handleRegisterLesson} className="space-y-4">
//       <input
//         type="text"
//         placeholder="Lesson Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-yellow-500 outline-none"
//       />
//       <input
//         type="text"
//         placeholder="Subject"
//         value={subject}
//         onChange={(e) => setSubject(e.target.value)}
//         className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-yellow-500 outline-none"
//       />
//       <button
//         type="submit"
//         className="w-full bg-yellow-500 text-white font-semibold py-3 rounded-lg hover:bg-yellow-600 transition duration-300"
//       >
//         ➕ Add Lesson
//       </button>
//     </form>
//   </div>

//   {/* Error Message */}
//   {error && <p className="text-red-500 text-center">{error}</p>}

//   {/* Lessons List */}
//   <h2 className="text-2xl font-semibold text-gray-800 mb-4">📖 Lessons</h2>
//   {loading ? (
//     <p className="text-center text-gray-500">Loading lessons...</p>
//   ) : lessons.length === 0 ? (
//     <p className="text-center text-gray-500">No lessons found.</p>
//   ) : (
//     <div className="grid gap-4 md:grid-cols-2">
//       {lessons.map((lesson) => (
//         <div key={lesson._id} className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition duration-300">
//           <h2 className="text-lg font-semibold text-gray-700">{lesson.title}</h2>
//           <p className="text-gray-600">📘 Subject: {lesson.subject}</p>
//           <p className="text-gray-500">📅 Date: {new Date(lesson.date).toLocaleDateString("en-GB")}</p>
//           <a
//           href={`/teacher/attendance/lesson/${lesson._id}`}
//           className="inline-block mt-3 bg-yellow-400 text-gray-900 font-semibold px-2 py-2 rounded-lg shadow-md hover:bg-yellow-500 transition duration-300" 
//            >
//            Take Attendance
//           </a>
//         </div>
//       ))}
//     </div>
//   )}
// </div>

//   );
// };

// export default TeacherAttendanceDashboard;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

const TeacherAttendanceDashboard = () => {
  const [lessons, setLessons] = useState([]);
  const [filteredLessons, setFilteredLessons] = useState([]); // Filtered list
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [selectedDate, setSelectedDate] = useState("DD/MM/YYYY"); // State for date filter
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
          setFilteredLessons(res.data); // Initialize with all lessons
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to fetch lessons");
          setLoading(false);
        });
    }
  }, [teacherId]);

  // Filter lessons by selected date
  useEffect(() => {
    if (selectedDate && selectedDate != "DD/MM/YYYY") {
      const filtered = lessons.filter((lesson) => {
        const lessonDate = new Date(lesson.date).toISOString().split("T")[0]; // Format as YYYY-MM-DD
        return lessonDate === selectedDate;
      });
      setFilteredLessons(filtered);
    } else {
      setFilteredLessons(lessons);
    }
  }, [selectedDate, lessons]);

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
    } catch {
      setError("Error creating lesson");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">📚 Attendance Management</h1>

      {/* Lesson Registration Form */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Create a New Lesson</h2>
        <form onSubmit={handleRegisterLesson} className="space-y-4">
          <input
            type="text"
            placeholder="Lesson Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-yellow-500 outline-none"
          />
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-yellow-500 outline-none"
          />
          <button
            type="submit"
            className="w-full bg-yellow-500 text-white font-semibold py-3 rounded-lg hover:bg-yellow-600 transition duration-300"
          >
            ➕ Add Lesson
          </button>
        </form>
      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 text-center">{error}</p>}

      {/* Date Filter */}
<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 bg-white shadow-md p-4 rounded-lg">
  <h2 className="text-xl font-semibold text-gray-700">📅 Filter by Date</h2>
  <div className="flex flex-col md:flex-row items-center gap-3">

    {/* Date Input */}
    <div className="relative">
      {!selectedDate || selectedDate === "DD/MM/YYYY" ? (
        <input
          type="text"
          value="DD/MM/YYYY"
          className="border border-gray-300 p-2 rounded-lg text-gray-400 cursor-pointer w-[140px] text-center"
          onFocus={(e) => {
            e.target.type = "date"; // Change input to date picker when clicked
            e.target.value = ""; // Clear value
          }}
          onBlur={(e) => {
            if (!e.target.value) {
              e.target.type = "text"; // Revert to text if no date is selected
              e.target.value = "DD/MM/YYYY";
            }
          }}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      ) : (
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none w-[140px]"
        />
      )}
    </div>

    {/* Display Selected Date in DD/MM/YYYY Format */}
    {selectedDate && selectedDate !== "DD/MM/YYYY" && (
      <span className="text-gray-700 font-medium">
        Selected: {new Date(selectedDate).toLocaleDateString("en-GB")}
      </span>
    )}

    {/* Reset Filter Button */}
    {selectedDate && selectedDate !== "DD/MM/YYYY" && (
      <button
        onClick={() => setSelectedDate("DD/MM/YYYY")}
        className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 transition duration-300"
      >
        Reset Filter
      </button>
    )}
  </div>
</div>



      {/* Lessons List */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">📖 Lessons</h2>
      {loading ? (
        <p className="text-center text-gray-500">Loading lessons...</p>
      ) : filteredLessons.length === 0 ? (
        <p className="text-center text-gray-500">No lessons found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredLessons.map((lesson) => (
            <div key={lesson._id} className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition duration-300">
              <h2 className="text-lg font-semibold text-gray-700">{lesson.title}</h2>
              <p className="text-gray-600">📘 Subject: {lesson.subject}</p>
              <p className="text-gray-500">📅 Date: {new Date(lesson.date).toLocaleDateString("en-GB")}</p>
              <a
                href={`/teacher/attendance/lesson/${lesson._id}`}
                className="inline-block mt-3 bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-yellow-500 transition duration-300"
              >
                Take Attendance
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherAttendanceDashboard;
