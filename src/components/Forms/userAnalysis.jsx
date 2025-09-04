import React, { useState } from "react";
import axios from "axios";
import { FaPhone, FaSearch, FaUser, FaBook, FaVideo, FaTimes, FaGraduationCap, FaKey, FaEye, FaCalendar } from "react-icons/fa";

const EnrollmentByPhone = ({ closePopup }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [enrollmentData, setEnrollmentData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [codeSearchTerm, setCodeSearchTerm] = useState("");

  const fetchEnrollment = async () => {
    setError(null);
    setLoading(true);
    setEnrollmentData(null);

    try {
      const response = await axios.get(
        `/api/enrollment-by-phone/${phoneNumber}`
      );
      setEnrollmentData(response.data);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "An error occurred");
      } else {
        setError("Unable to fetch enrollment data. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.trim() === "") {
      setError("Phone number cannot be empty");
      return;
    }
    fetchEnrollment();
  };

  // Filter access codes based on search term
  const filteredAccessCodes = (() => {
    // The API now returns accessCodes field directly
    const accessCodes = enrollmentData?.accessCodes || [];
    
    console.log('Enrollment Data:', enrollmentData); // Debug log
    console.log('Access Codes found:', accessCodes); // Debug log
    
    if (!Array.isArray(accessCodes)) {
      console.log('Access codes is not an array:', accessCodes); // Debug log
      return [];
    }
    
    return accessCodes.filter(code => {
      const codeText = code.code || '';
      const videoTitle = code.videoTitle || '';
      
      return codeText.toLowerCase().includes(codeSearchTerm.toLowerCase()) ||
             videoTitle.toLowerCase().includes(codeSearchTerm.toLowerCase());
    });
  })();

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6 rounded-t-2xl flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <FaPhone className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Student Enrollment</h1>
                <p className="text-purple-100 text-sm">Search by phone number</p>
              </div>
            </div>
            <button
              onClick={closePopup}
              className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-white hover:bg-opacity-30 transition-colors duration-200"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Search Form */}
          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <FaPhone className="w-4 h-4 text-purple-600" />
                <span>Phone Number</span>
              </label>
              <input
                type="text"
                placeholder="Enter phone number to search"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-400"
                required
              />
            </div>
            
            <button
              type="submit"
              className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                loading 
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed" 
                  : "bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 focus:ring-4 focus:ring-purple-200 transform hover:scale-[1.02]"
              }`}
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Searching...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <FaSearch className="w-4 h-4" />
                  <span>Search Enrollment</span>
                </div>
              )}
            </button>
          </form>

          {/* Loading State */}
          {loading && (
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-gray-500 text-sm">Searching for enrollment data...</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 text-sm font-bold">!</span>
                </div>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Enrollment Data */}
          {enrollmentData && (
            <div className="space-y-6">
              {/* Student Details Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-5">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <FaUser className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-blue-900">Student Details</h2>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <FaUser className="w-4 h-4 text-blue-600" />
                    <span className="text-blue-800"><strong>Name:</strong> {enrollmentData.student.name}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FaPhone className="w-4 h-4 text-blue-600" />
                    <span className="text-blue-800"><strong>Phone:</strong> {enrollmentData.student.phoneNumber}</span>
                  </div>
                </div>
              </div>

              {/* Access Codes Card */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-5">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                    <FaKey className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-amber-900">Access Codes Used</h3>
                </div>
                
                {/* Debug Information */}
                <div className="mb-4 p-3 bg-amber-200 rounded-lg text-xs text-amber-800">
                  <p><strong>Debug Info:</strong></p>
                  <p>Raw enrollment data keys: {enrollmentData ? Object.keys(enrollmentData).join(', ') : 'No data'}</p>
                  <p>Access codes found: {filteredAccessCodes.length}</p>
                  <p>Search term: "{codeSearchTerm}"</p>
                </div>
                
                {/* Search Bar for Codes */}
                <div className="mb-4">
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search access codes..."
                      value={codeSearchTerm}
                      onChange={(e) => setCodeSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors duration-200 placeholder-amber-400"
                    />
                  </div>
                </div>

                {/* Access Codes List */}
                <div className="space-y-3">
                  {filteredAccessCodes.length > 0 ? (
                    filteredAccessCodes.map((code, index) => (
                      <div key={index} className="bg-white bg-opacity-60 rounded-lg p-3 border border-amber-200">
                        <div className="space-y-3">
                          {/* Code Header */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <FaKey className="w-4 h-4 text-amber-600" />
                              <div>
                                <p className="font-medium text-amber-900">
                                  {code.code || 'Unknown Code'}
                                </p>
                                {code.videoTitle && (
                                  <p className="text-sm text-amber-700">
                                    {code.videoTitle}
                                  </p>
                                )}
                                {code.status && (
                                  <p className="text-xs text-amber-600">
                                    Status: {code.status}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <FaEye className="w-4 h-4 text-amber-600" />
                              <span className="text-amber-800 font-medium">
                                {code.usageCount || 1}
                              </span>
                              <span className="text-amber-600 text-sm">uses</span>
                            </div>
                          </div>
                          
                          {/* Usage Dates */}
                          {code.usageDates && code.usageDates.length > 0 && (
                            <div className="border-t border-amber-200 pt-2">
                              <div className="flex items-center space-x-2 mb-2">
                                <FaCalendar className="w-3 h-3 text-amber-600" />
                                <span className="text-xs font-medium text-amber-700">Usage Dates:</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {code.usageDates.map((date, dateIndex) => (
                                  <span 
                                    key={dateIndex}
                                    className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-amber-100 text-amber-800 border border-amber-200"
                                  >
                                    {dateIndex === 0 ? 'First: ' : `Use ${dateIndex + 1}: `}{date}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-amber-600 text-sm">
                        {codeSearchTerm ? 'No codes found matching your search.' : 'No access codes found for this user.'}
                      </p>
                      <p className="text-amber-500 text-xs mt-2">
                        Available data keys: {enrollmentData ? Object.keys(enrollmentData).join(', ') : 'None'}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Enrolled Courses Card */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-5">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                    <FaBook className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-green-900">Enrolled Courses</h3>
                </div>
                <ul className="space-y-2">
                  {enrollmentData.courses.map((course) => (
                    <li key={course.id} className="flex items-start space-x-3">
                      <FaGraduationCap className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="text-green-800">
                        <strong>{course.title}</strong>
                        <p className="text-sm text-green-700">{course.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Videos Watched Card */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                    <FaVideo className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-purple-900">Videos Watched</h3>
                </div>
                <ul className="space-y-2">
                  {enrollmentData.videosWatched.map((video) => (
                    <li key={video.id} className="flex items-start space-x-3">
                      <FaVideo className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div className="text-purple-800">
                        <strong>{video.title}</strong>
                        <p className="text-sm text-purple-700">{video.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Close Button */}
        <div className="p-6 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={closePopup}
            className="w-full py-3 px-6 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 focus:ring-4 focus:ring-gray-200 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <FaTimes className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentByPhone;
