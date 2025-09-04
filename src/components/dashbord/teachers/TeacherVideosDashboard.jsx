import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus, FaSearch } from "react-icons/fa";
import VideoCreationForm from "../../Forms/videoCreationForm";
import AdminEditvideo from "@/components/popups/admin/AdminEditvideo";

import { useCookies } from 'react-cookie';
import { jwtDecode } from "jwt-decode";
import TeacherEditVideo from "@/components/popups/teacher/teacherEditVideo";
import TeacherVideoCreation from "@/components/Forms/teachers/teacherVideoCreation";


const TeacherVideosDashboard = () => {
  const [videos, setVideos] = useState([]);
  const [filter, setFilter] = useState("");
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [selectedvideo, setSelectedvideo] = useState(null);
  const [selectedId, setSelectedId] = useState("");
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const [cookies, setCookie,removeCookie] = useCookies(['jwt']);
  const token = cookies.jwt;
  let teacherId = "";
  if(token){
    const decodedJwt = jwtDecode(token);
    teacherId = decodedJwt.id;
  }
  

  const fetchvideos = async () => {
    try {
      const decodedJwt = jwtDecode(token);
      const teacherId = decodedJwt.id;
      setLoading(true);
      const response = await axios.get(`/api/videos/videos-by-teacher/${teacherId}`);
      setVideos(response.data);
    } catch (error) {
      console.error("Error fetching videos", error);
    } finally {
      setLoading(false);
    }
  };

  const handlevideoCreated = (newvideo) => {
    setVideos((prevvideos) => [...prevvideos, newvideo]);
  };

  const deletevideo = async (videoId) => {
    if (window.confirm("Are you sure you want to delete this video? This action cannot be undone.")) {
      try {
        setDeleteLoading(videoId);
        await axios.delete(`/api/videos/deleteVideoById/${videoId}`);
        fetchvideos();
      } catch (error) {
        console.error("Error deleting video", error);
        alert("Failed to delete video. Please try again.");
      } finally {
        setDeleteLoading(null);
      }
    }
  };

  const handleEditClick = (VideoData) => {
    setSelectedId(VideoData._id);
    setSelectedvideo(VideoData);
    setEditModalOpen(true);
  };

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  useEffect(() => {
    fetchvideos();
  }, []);

  const filteredvideos = videos.filter(
    (video) =>
      video.title?.toLowerCase().includes(filter.toLowerCase()) ||
      video.description?.toLowerCase().includes(filter.toLowerCase()) ||
      video.courseName?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 text-white py-8 px-8 rounded-xl shadow-xl mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold">Video Management</h1>
                <p className="text-purple-100 mt-1">Create and manage your educational videos</p>
              </div>
            </div>
            <button
              onClick={() => setAddModalOpen(true)}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <FaPlus className="w-4 h-4" />
              <span>Add Video</span>
            </button>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-purple-100">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search videos by title, description, or course name..."
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                value={filter}
                onChange={handleFilterChange}
              />
            </div>
            <div className="text-sm text-gray-500">
              {filteredvideos.length} of {videos.length} videos
            </div>
          </div>
        </div>

        {/* Videos Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-purple-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Title</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Course</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Created</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                        <span className="ml-3 text-gray-600">Loading videos...</span>
                      </div>
                    </td>
                  </tr>
                ) : filteredvideos.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="text-gray-500">
                        <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <p className="text-lg font-medium">No videos found</p>
                        <p className="text-sm">Get started by creating your first video</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredvideos.map((video) => (
                    <tr key={video._id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{video.title}</div>
                          <div className="text-sm text-gray-500">{video.courseName || "Unknown Course"}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 max-w-xs truncate">
                          {video.description || "No description available"}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          {video.courseName || "N/A"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col space-y-1">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            {video.isSegmented ? "Segmented" : "Single"}
                          </span>
                          {video.isSegmented && video.segments && video.segments.length > 0 && (
                            <span className="text-xs text-gray-600">({video.segments.length} parts)</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(video.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => handleEditClick({ ...video })}
                            className="text-purple-600 hover:text-purple-800 p-2 rounded-lg hover:bg-purple-50 transition-colors duration-200"
                            title="Edit video"
                          >
                            <FaEdit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deletevideo(video._id)}
                            disabled={deleteLoading === video._id}
                            className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors duration-200 disabled:opacity-50"
                            title="Delete video"
                          >
                            {deleteLoading === video._id ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                            ) : (
                              <FaTrash className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Video Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Add New Video</h2>
                  <button
                    onClick={() => setAddModalOpen(false)}
                    className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="p-6">
                <TeacherVideoCreation
                  teacherId={teacherId}
                  onClose={() => setAddModalOpen(false)}
                  onVideoCreated={handlevideoCreated}
                />
              </div>
            </div>
          </div>
        )}

        {/* Edit Video Modal */}
        <TeacherEditVideo
          teacherId={teacherId}
          show={isEditModalOpen}
          handleClose={() => setEditModalOpen(false)}
          videoData={selectedvideo}
          id={selectedId}
          fetchVideos={fetchvideos}
        />
      </div>
    </div>
  );
};

export default TeacherVideosDashboard;



