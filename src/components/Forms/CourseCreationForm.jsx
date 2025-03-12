"use client"

import React, { useState ,useEffect} from "react";
import axios from "axios";

const CourseCreationForm = ({ onClose, onCourseCreated }) => {
  const [courseData, setCourseData] = useState({
    title: "",
    description: "",
    teacherId: "",
    grade:"",
    imageUrl:"",
  });
  
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [file, setFile] = useState(null);
  const [teachers, setTeachers] = useState([]); // To store Teachers 

  // Fetch courses for the teacher on component mount
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(`/api/teachers`);
        if (response.status === 200) {
          setTeachers(response.data); // Update courses state
        } else {
          throw new Error("Failed to fetch courses");
        }
      } catch (error) {
        setErrorMessage(error.response?.data?.message || error.message);
      }
    };

    fetchCourses();
  }, []);


  // Handle input changes for course details
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourseData({ ...courseData, [name]: value });
  };
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.size <= 4 * 1024 * 1024) {
      setFile(selectedFile);
    } else {
      alert("File size must be less than 4MB.");
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    //alert("the array is : " + JSON.stringify(courseData))
    setLoading(true);
    setErrorMessage("");

    try {
      // Send course data to the backend including the image URL
      const formData = new FormData();
      formData.append("title", courseData.title);
      formData.append("description", courseData.description);
      formData.append("teacherId", courseData.teacherId);
      formData.append("grade", courseData.grade);
      formData.append("imageUrl", courseData.imageUrl);

      // Send POST request to backend
      const response = await axios.post("/api/newCourse", formData, {
        headers: {
          "Content-Type": "multipart/form-data", // Ensure correct headers for file uploads
        },
      });

      if (response.status === 201) {
        onCourseCreated(response.data); // Notify parent of the new course
        setCourseData({ title: "", description: "", teacherId: "" });
        setFile(null); // Reset image URL after creation
        onClose(); // Close the modal or form
      } else {
        throw new Error("Course creation failed.");
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-600 font-medium mb-1">Title</label>
        <input
          type="text"
          name="title"
          value={courseData.title}
          onChange={handleChange}
          placeholder="Enter course title"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        />
      </div>

      <div>
        <label className="block text-gray-600 font-medium mb-1">Description</label>
        <textarea
          name="description"
          value={courseData.description}
          onChange={handleChange}
          placeholder="Enter course description"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-gray-600 font-medium mb-1">Teacher Email </label>
        <select
          name="teacherId"
          value={courseData.teacherId}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        >
          <option value="" disabled>
            Select a teacher
          </option>
          {teachers.map((teacher) => (
            <option key={teacher.email} value={teacher._id}>
              {teacher.email}
            </option>
          ))}
        </select>
      </div>

      {/* Grade Selection */}
  <div>
    <label className="block text-gray-600 font-medium mb-1">Choose Grade</label>
    <select
      name="grade"
      value={courseData.grade}
      onChange={handleChange}
      className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
      required
    >
      <option value="" disabled>
        Select a grade
      </option>
      <option value="middle_1">Middle 1</option>
      <option value="middle_2">Middle 2</option>
      <option value="middle_3">Middle 3</option>
      <option value="senior_1">Senior 1</option>
      <option value="senior_2">Senior 2</option>
      <option value="senior_3">Senior 3</option>
    </select>
  </div>
    {/*  End Grade  */ }

      

    <div>
        <label className="block text-gray-600 font-medium mb-1">Image Url</label>
        <input
          type="text"
          name="imageUrl"
          value={courseData.imageUrl}
          onChange={handleChange}
          placeholder="Enter course image Url"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        />
      </div>

      {errorMessage && <p className="text-red-500">{errorMessage}</p>}

      <button
        type="submit"
        className={`w-full px-4 py-2 rounded-lg ${
          loading
            ? "bg-yellow-500 cursor-not-allowed"
            : "text-black-700 hover:text-white border border-yellow-500 hover:bg-yellow-500"
        }`}
        disabled={loading}
      >
        {loading ? "Creating Course..." : "Create Course"}
      </button>
    </form>
  );
};

export default CourseCreationForm;
