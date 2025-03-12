import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft, MdKeyboardDoubleArrowRight, MdKeyboardDoubleArrowLeft } from "react-icons/md";
import VideoCreationForm from "../../Forms/videoCreationForm";
import AdminEditvideo from "@/components/popups/admin/AdminEditvideo";

const AdminVideosDashboard = () => {
  const [videos, setVideos] = useState([]);
  const [filter, setFilter] = useState("");
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [selectedvideo, setSelectedvideo] = useState(null);
  const [selectedId, setSelectedId] = useState("");
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [loading, setLoading] = useState(true); // Loading state

  const [currentPage, setCurrentPage] = useState(1);  // Current page for pagination
  const videosPerPage = 10;  // Number of videos per page

  const fetchvideos = async () => {
    try {
      setLoading(true); // Set loading to true while fetching data
      const response = await axios.get("/api/videos/videos-with-course-name");
      setVideos(response.data);
    } catch (error) {
      console.error("Error fetching videos", error);
    } finally {
      setLoading(false); // Set loading to false after data is fetched
    }
  };

  const handlevideoCreated = (newvideo) => {
    setVideos((prevvideos) => [...prevvideos, newvideo]);
  };

  const deletevideo = async (videoId) => {
    try {
      await axios.delete(`/api/videos/deleteVideoById/${videoId}`);
      fetchvideos(); // Refresh data after deletion
    } catch (error) {
      console.error("Error deleting video", error);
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

  // Calculate the videos to display based on currentPage
  const indexOfLastVideo = currentPage * videosPerPage;
  const indexOfFirstVideo = indexOfLastVideo - videosPerPage;
  const currentVideos = filteredvideos.slice(indexOfFirstVideo, indexOfLastVideo);

  const nextPage = () => {
    if (currentPage * videosPerPage < filteredvideos.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const goToFirstPage = () => {
    setCurrentPage(1);
  };

  const goToLastPage = () => {
    setCurrentPage(Math.ceil(filteredvideos.length / videosPerPage));
  };

  const totalPages = Math.ceil(filteredvideos.length / videosPerPage); // Calculate total pages

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl md:text-3xl font-bold mb-4">Video Management</h1>

      {/* Filter and Add video Button */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
        <input
          type="text"
          placeholder="Filter by title, description, or Course name"
          className="border p-2 w-full sm:w-[48%] text-base md:text-lg"
          value={filter}
          onChange={handleFilterChange}
        />
        <button
          onClick={() => setAddModalOpen(true)}
          className="text-yellow-500 hover:text-white border border-yellow-700 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:border-yellow-500 dark:text-yellow-500 dark:hover:text-white dark:hover:bg-yellow-500 dark:focus:ring-yellow-600"
        >
          Add Video
        </button>
      </div>

      {/* Video Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border p-2 text-base md:text-lg">Title</th>
              <th className="border p-2 text-base md:text-lg">Description</th>
              <th className="border p-2 text-base md:text-lg">Course Name</th>
              <th className="border p-2 text-base md:text-lg">Youtube Link</th>
              <th className="border p-2 text-base md:text-lg">image Url</th>
              <th className="border p-2 text-base md:text-lg">Created At</th>
              <th className="border p-2 text-base md:text-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? ( // Show loading indicator while data is being fetched
              <tr>
                <td colSpan="6" className="text-center p-4">
                  Loading videos...
                </td>
              </tr>
            ) : (
              currentVideos.map((video) => (
                <tr key={video._id}>
                  <td className="border p-2">{video.title}</td>
                  <td className="border p-2">{video.description || "N/A"}</td>
                  <td className="border p-2">{video.courseName || "Unknown Course"}</td>
                  <td className="border p-2">{video.youtubeLink || "Unknown youtubeLink"}</td>
                  <td className="border p-2">{video.imageUrl || "Unknown "}</td>
                  <td className="border p-2">{new Date(video.createdAt).toLocaleDateString()}</td>
                  <td className="border p-2 flex gap-2">
                    <button
                      onClick={() => handleEditClick({ ...video })}
                      className="text-yellow-500"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => deletevideo(video._id)}
                      className="text-red-500"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between sm:justify-end items-center mt-4 space-x-2 flex-wrap">
        <button
          onClick={goToFirstPage}
          className="text-yellow-500 hover:text-white p-2 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-500 font-medium rounded-lg text-sm"
        >
          <MdKeyboardDoubleArrowLeft />
        </button>
        <button
          onClick={prevPage}
          className="text-yellow-500 hover:text-white p-2 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-500 font-medium rounded-lg text-sm"
          disabled={currentPage === 1}
        >
          <MdKeyboardArrowLeft />
        </button>
        <div className="flex gap-2">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              onClick={() => goToPage(index + 1)}
              className={`px-3 py-1 rounded-lg ${
                currentPage === index + 1
                  ? "bg-yellow-500 text-white"
                  : "bg-yellow-500 text-gray-700"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <button
          onClick={nextPage}
          className="text-yellow-500 hover:text-white p-2 hover:bg-yellow-600 focus:ring-4 focus:outline-none focus:ring-yellow-500 font-medium rounded-lg text-sm"
          disabled={currentPage * videosPerPage >= filteredvideos.length}
        >
          <MdKeyboardArrowRight />
        </button>
        <button
          onClick={goToLastPage}
          className="text-yellow-500 hover:text-white p-2 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-500 font-medium rounded-lg text-sm"
        >
          <MdKeyboardDoubleArrowRight />
        </button>
      </div>

      {/* Modal for Add video */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-[90%] max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold mb-4">Add New video</h2>
              <button
                onClick={() => setAddModalOpen(false)}
                className="text-gray-500 hover:text-gray-800"
                aria-label="Close"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <VideoCreationForm
              onClose={() => setAddModalOpen(false)}
              onVideoCreated={handlevideoCreated}
            />
          </div>
        </div>
      )}

      {/* Modal for Edit video */}
      <AdminEditvideo
        show={isEditModalOpen}
        handleClose={() => setEditModalOpen(false)}
        videoData={selectedvideo}
        id={selectedId}
        fetchVideos={fetchvideos}
      />
    </div>
  );
};

export default AdminVideosDashboard;
