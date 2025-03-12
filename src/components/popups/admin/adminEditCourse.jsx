"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminEditCourse = ({ show, handleClose, courseData, id ,fetchCourses }) => {
  // Initialize formData with empty values
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    teacherId: "",
    grade:"",
    imageUrl:"",
  });

  const [teachers, setTeachers] = useState([]); // To store Teachers 
  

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
  // Sync formData with courseData when courseData changes
  useEffect(() => {
    if (courseData) {
        //alert(JSON.stringify(courseData.image));
        
      setFormData({
        title: courseData.title || "",
        description: courseData.description || "",
        teacherId: courseData.teacherId || "",
        grade: courseData.grade || "",
        imageUrl:courseData.imageUrl || "",
      });
      
    }
  }, [courseData]); // Re-run whenever courseData changes

  // Handle form field changes
  const handleChange = (e) => {
    const { title, value } = e.target;
    setFormData((prev) => ({ ...prev, [title]: value }));
  };

  // Handle form submission to update user data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      alert("title: "+formData.title + "imageUrl: " + formData.imageUrl )
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("teacherId", formData.teacherId);
      formDataToSend.append("grade", formData.grade);
      formDataToSend.append("imageUrl", formData.imageUrl);

      await axios.put(`/api/courses/updateCourseById/${id}`, formDataToSend, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      fetchCourses(); // Fetch updated courses list
      handleClose(); // Close the modal
    } catch (error) {
      console.error("Error updating course", error);
    }
  };

 

  if (!show) return null; // Don't render if not visible

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-xl font-bold mb-4">Edit Course</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">title</label>
            <input
              type="text"
              title="title"
              value={formData.title}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">description</label>
            <input
              type="description"
              title="description"
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            />
          </div>
    
          {/* teacher email Dropdown */}
         <div className="mb-4" >
              <label className="block text-sm font-medium text-gray-700">Teacher Email</label>
              <select
            name="teacherId"
            title="teacherId"
            value={formData.teacherId}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
             >
            <option value="" disabled>
             Select a Teacher
            </option>
          {teachers.map((teacher) => (
           <option key={teacher._id} value={teacher._id}>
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
      title="grade"
      value={formData.grade}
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

     <div className="mb-2 mt-2">
            <label className="block text-sm font-medium text-gray-700">Image Url</label>
            <input
              type="text"
              title="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            />
          </div>


          
          
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="bg-gray-500 text-white px-4 py-2 rounded-md shadow-sm hover:bg-gray-600 mr-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-yellow-500 text-white px-4 py-2 rounded-md shadow-sm hover:bg-yellow-500"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminEditCourse;
