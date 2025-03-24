"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';

const TeacherEditVideo = ({ show, handleClose, videoData, id, fetchVideos, teacherId }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    courseId: "",
    youtubeLink: "",
    imageUrl: ""
  });
  const [numberOfCodes, setNumberOfCodes] = useState("");
  const [courses, setCourses] = useState([]);

  const router = useRouter();
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(`/api/courses/by-teacher/${teacherId}`);
        if (response.status === 200) {
          setCourses(response.data);
        } else {
          throw new Error("Failed to fetch courses");
        }
      } catch (error) {
        console.log(error.response?.data?.message || error.message);
      }
    };
    fetchCourses();
  }, [teacherId]);

  useEffect(() => {
    if (videoData) {
      setFormData({
        title: videoData.title || "",
        description: videoData.description || "",
        courseId: videoData.courseId || "",
        youtubeLink: videoData.youtubeLink || "",
        imageUrl: videoData.image || ""
      });
      setNumberOfCodes("");
    }
  }, [videoData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDetailsPage = () => {
    router.push(`/teacher/video/${id}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/videos/updateVideoById/${id}`, { ...formData, numberOfCodes });
      fetchVideos();
      handleClose();
    } catch (error) {
      console.error("Error updating video", error);
    }
  };

  const handleCodesChange = (e) => {
    setNumberOfCodes(e.target.value);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-4xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Edit Video</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Course Name</label>
              <select name="courseId" value={formData.courseId} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm">
                <option value="" disabled>Select a course</option>
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>{course.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">YouTube Link</label>
              <input type="url" name="youtubeLink" value={formData.youtubeLink} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Generate More Access Codes</label>
              <input type="number" name="numberOfCodes" value={numberOfCodes} onChange={handleCodesChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm" />
              <button type="button" onClick={handleDetailsPage} className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-md shadow-sm hover:bg-yellow-500">See All Video Details</button>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Video Thumbnail (URL)</label>
              {formData.imageUrl && <img src={formData.imageUrl} alt="Video Thumbnail" className="w-full h-40 object-cover rounded-md mt-2" />}
              <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="Enter image URL" className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm" />
            </div>
          </div>
          <div className="flex justify-end mt-6">
            <button type="button" onClick={handleClose} className="bg-gray-500 text-white px-6 py-2 rounded-md shadow-sm hover:bg-gray-600 mr-2">Cancel</button>
            <button type="submit" className="bg-yellow-500 text-white px-6 py-2 rounded-md shadow-sm hover:bg-yellow-600">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherEditVideo;
