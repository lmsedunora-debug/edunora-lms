"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft, MdKeyboardDoubleArrowRight, MdKeyboardDoubleArrowLeft } from "react-icons/md";
import AdminEditQrStudent from "@/components/popups/admin/adminEditQrStudent";
import AdminQrStduentRegistrationForm from "@/components/Forms/adminQrStudentRegisteration";
import QrPopup from "@/components/popups/admin/QrPopup";

const AdminQrStudentDashboard = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [isRegisterPopupOpen, setIsRegisterPopupOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [selectedQrStudent, setSelectedQrStudent] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);  // Current page for pagination
  const usersPerPage = 10;  // Number of users per page

  const columns = ["name", "email", "grade", "parentContact"];

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const response = await axios.get("/api/qrStudent/getAllStudents");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users", error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`/api/qrStudent/deleteById/${id}`);
      fetchUsers(); // Refresh data after deletion
    } catch (error) {
      console.error("Error deleting user", error);
    }
  };

  useEffect(() => {
    fetchUsers(); // Fetch users on component load
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.email.includes(filter) ||
      user.name.includes(filter)
  );

  // Calculate the users to display based on currentPage
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handleEditClick = (userData) => {
    setSelectedId(userData._id);
    setSelectedUser(userData);
    setEditModalOpen(true);
  };

  const handleQrClick = (userData) => {
    setShowQR(true)
    setSelectedQrStudent(userData);
  };


  const nextPage = () => {
    if (currentPage * usersPerPage < filteredUsers.length) {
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
    setCurrentPage(Math.ceil(filteredUsers.length / usersPerPage));
  };

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage); // Calculate total pages

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl md:text-3xl font-bold mb-4">Qr Student Management</h1>
  
      {/* Filter and Add User Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
        <input
          type="text"
          placeholder="Filter by name, or email"
          className="border p-2 w-full sm:w-[48%] text-base md:text-lg"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <button
          onClick={() => setIsRegisterPopupOpen(true)}
          className="text-yellow-500 hover:text-white border border-yellow-700 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:border-yellow-500 dark:text-yellow-500 dark:hover:text-white dark:hover:bg-yellow-500 dark:focus:ring-yellow-600"
        >
          Add Qr Student
        </button>
      </div>
  
      {/* Popup */}
      {isRegisterPopupOpen && (
        <AdminQrStduentRegistrationForm onClose={() => setIsRegisterPopupOpen(false)} />
      )}
  
      {/* User Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} className="border p-2 text-base md:text-lg">
                  {column.charAt(0).toUpperCase() + column.slice(1)}
                </th>
              ))}
              <th className="border p-2 text-base md:text-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user) => (
              <tr key={user._id}>
                {columns.map((column) => (
                  <td key={column} className="border p-2 text-sm md:text-base">
                    {user[column]}
                  </td>
                ))}
                <td className="border p-2 flex justify-center gap-2 text-sm md:text-base">
                <button
                   onClick={() => handleQrClick({ ...user })}
                  className="text-yellow-500 hover:text-white border border-yellow-700 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:border-yellow-500 dark:text-yellow-500 dark:hover:text-white dark:hover:bg-yellow-500 dark:focus:ring-yellow-600"
                 >
                  Qr Code
                </button>
                  <button
                    onClick={() => handleEditClick({ ...user })}
                    className="text-yellow-500"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => deleteUser(user._id)}
                    className="text-red-500"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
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
          disabled={currentPage * usersPerPage >= filteredUsers.length}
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
  
      {/* Edit User Modal */}
      <AdminEditQrStudent
        show={isEditModalOpen}
        handleClose={() => setEditModalOpen(false)}
        userData={selectedUser}
        id={selectedId}
        fetchUsers={fetchUsers}
      />

      {/* student Qr Modal */}
      {showQR && 
      <QrPopup 
       student={selectedQrStudent}
       onClose={() => setShowQR(false)} />
      }
    </div>
  );
  
  
};

export default AdminQrStudentDashboard;
