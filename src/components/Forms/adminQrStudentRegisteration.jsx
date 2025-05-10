import React, { useState } from "react";
import axios from "axios";
import { useEffect } from 'react';

const AdminQrStduentRegistrationForm = ({ onSubmit , onClose }) => {
  const [adminData, setadminData] = useState({
    name: "",
    email: "",
    parentContact: "",
    grade: "",
  });


  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setadminData({ ...adminData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/qrStudent/registerQrStudent", {
        ...adminData,
      });
      setSuccessMessage("Student registered successfully!");
      setadminData({
        name: "",
        email: "",
        parentContact: "",
        grade: "",
      });
    } catch (error) {
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };


  return (
   

<div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center">
<div className="bg-white rounded-lg shadow-lg w-96 p-6 relative">
  {/* Close Button */}
  <button
    className="absolute top-2 right-2 text-gray-600 hover:text-gray-800 text-2xl font-bold"
    onClick={onClose}
  >
    &times;
  </button>

  <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-600 font-medium mb-1">Name</label>
        <input
          type="text"
          name="name"
          value={adminData.name}
          onChange={handleChange}
          placeholder="Enter Name"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        />
      </div>
      <div>
        <label className="block text-gray-600 font-medium mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={adminData.email}
          onChange={handleChange}
          placeholder="Enter Email"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        />
      </div>
      <div>
        <label className="block text-gray-600 font-medium mb-1">Parent Contact</label>
        <input
          type="text"
          name="parentContact"
          value={adminData.parentContact}
          onChange={handleChange}
          placeholder="Enter Parent Contact"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
          required
        />
      </div>
      
      <div>
        <label className="block text-gray-600 font-medium mb-1">Student Grade</label>
        <input
          type="text"
          name="grade"
          value={adminData.grade}
          onChange={handleChange}
          placeholder="Enter Phone Number"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-500"
        />
      </div>
      

      {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      {successMessage && <p className="text-green-500">{successMessage}</p>}

      <button
        type="submit"
        className={`w-full px-4 py-2 rounded-lg ${
          loading ? "bg-gray-400 cursor-not-allowed" : "text-black-700 hover:text-white border border-yellow-500 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-500 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-yellow-500 dark:text-black-500 dark:hover:text-white dark:hover:bg-yellow-500 dark:focus:ring-yellow-500"
        }`}
        disabled={loading}
      >
        {loading ? "Registering..." : "Register"}
      </button>
    </form>


  </div>
  </div>

  );
};

export default AdminQrStduentRegistrationForm;
