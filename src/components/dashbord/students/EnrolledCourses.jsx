'use client'
import React, { useState, useEffect } from "react";
import { FaBook, FaUser, FaCalendar, FaSearch, FaPlay, FaEye, FaGraduationCap, FaArrowLeft } from "react-icons/fa";
import { useCookies } from "react-cookie";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import CourseCard2 from "@/components/cards/courseCard2";

const EnrolledCourses = ({ onBackToAllCourses }) => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [videosWatched, setVideosWatched] = useState([]);
  const [studentInfo, setStudentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [cookies] = useCookies(['jwt']);

  useEffect(() => {
    if (cookies.jwt) {
      fetchEnrolledCourses();
    }
  }, [cookies.jwt]);

  useEffect(() => {
    // Filter courses based on search term
    if (searchTerm.trim() === "") {
      setFilteredCourses(enrolledCourses);
    } else {
      const filtered = enrolledCourses.filter((course) =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (course.grade && course.grade.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (course.teacherName && course.teacherName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredCourses(filtered);
    }
  }, [searchTerm, enrolledCourses]);

  const fetchEnrolledCourses = async () => {
    try {
      const decodedJwt = jwtDecode(cookies.jwt);
      const studentId = decodedJwt.id;
      
      console.log("JWT decoded:", decodedJwt);
      console.log("Student ID:", studentId);
      console.log("API URL:", `/api/student/enrolled-courses/${studentId}`);

      const response = await axios.get(`/api/student/enrolled-courses/${studentId}`);
      const data = response.data;

      console.log("API Response:", data);
      console.log("Courses data:", data.courses);
      if (data.courses.length > 0) {
        console.log("First course:", data.courses[0]);
      }

      setStudentInfo(data.student);
      setEnrolledCourses(data.courses);
      setVideosWatched(data.videosWatched);
      setFilteredCourses(data.courses);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleBackToAllCourses = () => {
    if (onBackToAllCourses) {
      onBackToAllCourses();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-4">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={handleBackToAllCourses}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white text-purple-600 rounded-xl border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-300 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
          >
            <FaArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </button>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <FaGraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">My Enrolled Courses</h1>
                <p className="text-purple-100 text-lg">
                  Welcome back, {studentInfo?.name || 'Student'}!
                </p>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center space-x-3">
                  <FaBook className="w-6 h-6 text-purple-200" />
                  <div>
                    <div className="text-2xl font-bold">{enrolledCourses.length}</div>
                    <div className="text-purple-200 text-sm">Courses Enrolled</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center space-x-3">
                  <FaPlay className="w-6 h-6 text-purple-200" />
                  <div>
                    <div className="text-2xl font-bold">{videosWatched.length}</div>
                    <div className="text-purple-200 text-sm">Videos Watched</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center space-x-3">
                  <FaEye className="w-6 h-6 text-purple-200" />
                  <div>
                    <div className="text-2xl font-bold">
                      {enrolledCourses.length > 0 ? Math.round((videosWatched.length / enrolledCourses.length) * 100) : 0}%
                    </div>
                    <div className="text-purple-200 text-sm">Progress</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search enrolled courses..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm shadow-sm"
            />
          </div>
        </div>

        {/* Enrolled Courses Grid - Using CourseCard2 for identical design */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map((course) => (
              <div key={course._id} className="relative">
                {/* Enrollment Badge Overlay */}
                <div className="absolute top-3 right-3 z-10">
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                    Enrolled
                  </div>
                </div>
                
                {/* Course Card with same design as All Courses */}
                <CourseCard2
                  title={course.title}
                  category={course.grade || "Course"}
                  imageUrl={course.imageUrl}
                  id={course._id}
                  duration={course.duration}
                />
                
                {/* Additional Enrolled Info Below Card */}
                <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <FaUser className="w-4 h-4 text-purple-500" />
                      <span>{course.teacherName || "Unknown Teacher"}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaCalendar className="w-4 h-4 text-purple-500" />
                      <span>{formatDate(course.enrolledAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaBook className="w-12 h-12 text-purple-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {searchTerm ? "No courses found" : "No courses enrolled yet"}
            </h3>
            <p className="text-gray-500 mb-6">
              {searchTerm 
                ? "Try adjusting your search terms." 
                : "Start your learning journey by enrolling in courses using access codes."
              }
            </p>
            {!searchTerm && (
              <button 
                onClick={handleBackToAllCourses}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-xl font-medium transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Browse Available Courses
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EnrolledCourses;
