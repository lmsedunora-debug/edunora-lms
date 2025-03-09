'use client'
import { useRouter, useSearchParams } from "next/navigation";
import CourseCard from "@/components/cards/courseCard";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentDashboard({ searchquery }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const grades = [
    { label: "All Grades", value: "" },
    { label: "Middle 1", value: "middle_1" },
    { label: "Middle 2", value: "middle_2" },
    { label: "Middle 3", value: "middle_3" },
    { label: "Senior 1", value: "senior_1" },
    { label: "Senior 2", value: "senior_2" },
    { label: "Senior 3", value: "senior_3" },
  ];

  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [selectedGrade, setSelectedGrade] = useState(""); // Grade filter state
  const [loading, setLoading] = useState(true); // Loading state
  const searchTerm = searchquery || ""; // Use the search query passed from the navbar

  // Fetch all courses with images
  useEffect(() => {
    setLoading(true); // Set loading before fetching
    axios.get('/api/courses-with-images')
      .then((response) => {
        setCourses(response.data);
        setFilteredCourses(response.data); // Initially show all courses
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false); // Set loading to false after fetching
      });
  }, []);

  // Combine Search & Grade Filtering Together
  useEffect(() => {
    let filtered = courses;

    // Apply grade filter if selected
    if (selectedGrade) {
      filtered = filtered.filter((course) => course.grade === selectedGrade);
    }

    // Apply search filter if there's a query from the navbar
    if (searchTerm) {
      filtered = filtered.filter((course) =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCourses(filtered);
  }, [searchTerm, selectedGrade, courses]); // Runs when search term, grade, or courses change

  // Grade filter function
  const handleGradeFilter = (event) => {
    setSelectedGrade(event.target.value);
  };

  return (
    <div>
      {loading ? (
        // Show a loading message or spinner while fetching courses
        <div className="flex justify-center items-center h-screen">
          <p className="text-gray-600 text-lg font-semibold">Loading courses...</p>
        </div>
      ) : (
        <>
          {/* Grade Filter Dropdown */}
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-1">Filter by Grade</label>
            <select
              value={selectedGrade}
              onChange={handleGradeFilter}
              className="w-[20] px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
            >
              {grades.map((grade) => (
                <option key={grade.value} value={grade.value}>
                  {grade.label}
                </option>
              ))}
            </select>
          </div>

          {/* Course Cards */}
          <div className="grid sm:mt-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <CourseCard
                  key={course._id}
                  id={"student/videos/" + course._id}
                  title={course.title}
                  category={course.category || "No category"}
                  imageUrl={course.image || "/testlms.PNG"}
                  duration={course.duration || "N/A"}
                />
              ))
            ) : (
              <p className="text-gray-600 text-center col-span-full">No courses found.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
