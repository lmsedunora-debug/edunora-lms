
'use client'
import { useRouter, useSearchParams } from "next/navigation";
import CourseCard from "@/components/cards/courseCard";
import CourseCard2 from "@/components/cards/courseCard2";
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { debounce } from "lodash"; // Import debounce function

export default function StudentDashboard({ searchquery }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Grade Filter Options
  const grades = [
    { label: "All Grades", value: "" },
    { label: "Middle 1", value: "middle_1" },
    { label: "Middle 2", value: "middle_2" },
    { label: "Middle 3", value: "middle_3" },
    { label: "Senior 1", value: "senior_1" },
    { label: "Senior 2", value: "senior_2" },
    { label: "Senior 3", value: "senior_3" },
  ];

  // **State Variables**
  const [courses, setCourses] = useState([]);
  const [selectedGrade, setSelectedGrade] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); 
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 10;

  // **Debounced Fetch Courses Function**
  const fetchCourses = useCallback(
    debounce(async (newPage, newGrade, newSearchTerm) => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/courses-with-pagination`, {
          params: { page: newPage, grade: newGrade, search: newSearchTerm },
        });

        setCourses(response.data.courses);
        setHasMore(response.data.hasMore);

        // Fetch images separately
        //response.data.courses.forEach((course) => fetchCourseImage(course._id));
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    }, 500), // **Debounce API call to 500ms**
    []
  );

  

  // **Trigger API Call When Page, Grade, or Search Changes**
  useEffect(() => {
    fetchCourses(page, selectedGrade, searchTerm);
  }, [page, selectedGrade, searchTerm, fetchCourses]); 

  // **Handle search input change**
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setPage(1); // Reset to first page when searching
  };

  // **Handle grade filter change**
  const handleGradeChange = (value) => {
    setSelectedGrade(value);
    setPage(1); // Reset to first page when filtering
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* **Header Section** */}
      <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 text-white py-8 px-6 rounded-xl shadow-xl mb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Learning Dashboard</h1>
          <p className="text-purple-100 text-lg">Discover and explore our comprehensive course collection</p>
        </div>
      </div>

      {/* **Search & Filter Section** */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-purple-100">
          <div className="flex flex-col lg:flex-row items-center gap-4">
            {/* **Search Input** */}
            <div className="relative flex-1 w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200"
                placeholder="Search for courses..."
              />
            </div>

            {/* **Grade Filter Dropdown** */}
            <div className="relative w-full lg:w-auto">
              <select
                value={selectedGrade}
                onChange={(e) => handleGradeChange(e.target.value)}
                className="w-full lg:w-48 px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 appearance-none bg-white"
              >
                {grades.map((grade) => (
                  <option key={grade.value} value={grade.value}>
                    {grade.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="h-5 w-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* **Loading Indicator** */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          <span className="ml-3 text-purple-600 font-medium">Loading courses...</span>
        </div>
      )}

      {/* **Course Cards Grid** */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        {courses.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <CourseCard2
                key={course._id}
                id={"student/videos/" + course._id}
                title={course.title}
                category={course.category || "No category"}
                imageUrl={course.imageUrl || "/images/oracle-logo2.jpeg"} 
                duration={course.duration || "N/A"}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-white rounded-xl shadow-lg p-8 border border-purple-100">
              <svg className="mx-auto h-16 w-16 text-purple-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          </div>
        )}
      </div>

      {/* **Pagination Section** */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <div className="flex justify-center items-center space-x-4">
          <button
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              page === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
            }`}
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
          >
            <div className="flex items-center space-x-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Previous</span>
            </div>
          </button>

          <div className="px-4 py-2 bg-white rounded-lg shadow-md border border-purple-100">
            <span className="text-purple-600 font-medium">Page {page}</span>
          </div>

          <button
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              !hasMore
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
            }`}
            disabled={!hasMore}
            onClick={() => setPage((prev) => prev + 1)}
          >
            <div className="flex items-center space-x-2">
              <span>Next</span>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
