
'use client'
import { useRouter, useSearchParams } from "next/navigation";
import CourseCard from "@/components/cards/courseCard";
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
  const [courseImages, setCourseImages] = useState({});
  const [selectedGrade, setSelectedGrade] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); 
  const [filterValues, setFilterValues] = useState({ search: "", grade: "" }); // **Stores user input before applying filter**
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

  // **Fetch Course Image Separately**
  const fetchCourseImage = async (courseId) => {
    try {
      if (!courseImages[courseId]) {
        const response = await axios.get(`/api/course-image/${courseId}`);
        setCourseImages((prevImages) => ({ ...prevImages, [courseId]: response.data.image }));
      }
    } catch (error) {
      console.error("Error fetching course image:", error);
    }
  };

  // **Trigger API Call When Page, Grade, or Search Changes**
  useEffect(() => {
    fetchCourses(page, selectedGrade, searchTerm);
  }, [page, selectedGrade, searchTerm, fetchCourses]); 

  // **Apply Filters When Button is Clicked**
  const applyFilters = () => {
    setSearchTerm(filterValues.search); // Apply search
    setSelectedGrade(filterValues.grade); // Apply grade filter
  };

  return (
    <div>
      {/* **Search & Filter Row with Apply Button** */}
      <div className="flex items-center gap-4 mb-4">
        {/* **Search Input** */}
        <input
          type="text"
          value={filterValues.search}
          onChange={(e) => setFilterValues({ ...filterValues, search: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-300"
          placeholder="Search for a course..."
        />

        {/* **Grade Filter Dropdown** */}
        <select
          value={filterValues.grade}
          onChange={(e) => setFilterValues({ ...filterValues, grade: e.target.value })}
          className="px-4 py-2 border rounded-lg focus:ring focus:ring-yellow-300"
        >
          {grades.map((grade) => (
            <option key={grade.value} value={grade.value}>
              {grade.label}
            </option>
          ))}
        </select>

        {/* **Apply Button** */}
        <button
          onClick={applyFilters}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
        >
          Apply
        </button>
      </div>

      {/* **Course Cards** */}

        {/* **Loading Indicator** */}
        {loading && <p className="text-gray-600 text-center mt-4">Loading courses...</p>}
      <div className="grid sm:mt-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
        

        {courses.length > 0 ? (
          courses.map((course, index) => (
            <CourseCard
              key={course._id}
              id={"student/videos/" + course._id}
              title={course.title}
              category={course.category || "No category"}
              imageUrl={courseImages[course._id] || "/images/oracle-logo2.jpeg"} 
              duration={course.duration || "N/A"}
            />
          ))
        ) : (
          <p className="text-gray-600 text-center col-span-full">No courses found.</p>
        )}
      </div>

      {/* **Pagination Buttons** */}
      <div className="flex justify-center mt-6">
        <button
          className="px-4 py-2 mx-2 bg-gray-300 rounded-lg disabled:opacity-50"
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Previous Page
        </button>

        <button
          className="px-4 py-2 mx-2 bg-yellow-500 text-white rounded-lg disabled:opacity-50"
          disabled={!hasMore}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next Page
        </button>
      </div>

      
    </div>
  );
}
