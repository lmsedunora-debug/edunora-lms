
'use client'
import React, { useState, useEffect } from "react";
import CourseCard2 from "@/components/cards/courseCard2";
import CourseBanner from "@/components/cards/courseBanner";
import EnrolledCourses from "./EnrolledCourses";
import { FaSearch, FaBook, FaGraduationCap } from "react-icons/fa";

const StudentCoursesDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [activeTab, setActiveTab] = useState("all"); // "all" or "enrolled"

  useEffect(() => {
    if (activeTab === "all") {
      fetchCourses();
    }
  }, [activeTab]);

  useEffect(() => {
    // Filter courses based on search term
    if (searchTerm.trim() === "") {
      setFilteredCourses(courses);
    } else {
      const filtered = courses.filter((course) =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (course.category && course.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (course.grade && course.grade.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredCourses(filtered);
    }
  }, [searchTerm, courses]);

  const fetchCourses = async () => {
    try {
      // Use the endpoint that includes all course data
      const response = await fetch("/api/courses/get-courseand-teachername");
      const data = await response.json();
      console.log("Course data:", data); // Debug: see what fields are available
      setCourses(data);
      setFilteredCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchTerm(""); // Reset search when switching tabs
  };

  if (activeTab === "enrolled") {
    return <EnrolledCourses onBackToAllCourses={() => setActiveTab("all")} />;
  }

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
        {/* Course Banner */}
        <CourseBanner />

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex justify-center">
            <div className="bg-white rounded-xl p-1 shadow-lg border border-gray-200">
              <div className="flex space-x-1">
                <button
                  onClick={() => handleTabChange("all")}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === "all"
                      ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <FaBook className="w-4 h-4" />
                  <span>All Courses</span>
                </button>
                <button
                  onClick={() => handleTabChange("enrolled")}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === "enrolled"
                      ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <FaGraduationCap className="w-4 h-4" />
                  <span>My Enrolled Courses</span>
                </button>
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
              placeholder="Search courses..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map((course) => {
              console.log("=== ALL COURSES DEBUG ===");
              console.log("Course object:", course);
              console.log("Course keys:", Object.keys(course));
              console.log("Course imageUrl:", course.imageUrl);
              console.log("Course imageUrl type:", typeof course.imageUrl);
              console.log("Course imageUrl length:", course.imageUrl ? course.imageUrl.length : "undefined");
              console.log("Course _id:", course._id);
              console.log("Course title:", course.title);
              console.log("Course description:", course.description);
              console.log("Course grade:", course.grade);
              console.log("Course teacherName:", course.teacherName);
              console.log("=== END DEBUG ===");
              
              return (
                <CourseCard2
                  key={course._id}
                  title={course.title}
                  category={course.grade || course.category || "Course"}
                  imageUrl={course.imageUrl || course.image || course.bannerImage || null}
                  id={course._id}
                  duration={course.duration}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 text-lg">
              {searchTerm ? "No courses found matching your search." : "No courses available."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentCoursesDashboard;
