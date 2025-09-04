"use client";
import React, { useState, useEffect } from "react";
import { FaUsers, FaBook, FaVideo, FaGraduationCap, FaUserTie, FaUserShield, FaChartLine, FaCalendar } from "react-icons/fa";

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalVideos: 0,
    totalStudents: 0,
    totalTeachers: 0,
    totalAdmins: 0,
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      
      // Fetch all data in parallel
      const [usersResponse, coursesResponse, videosResponse] = await Promise.all([
        fetch("/api/users"),
        fetch("/api/courses/get-courseand-teachername"),
        fetch("/api/videos")
      ]);

      const users = await usersResponse.json();
      const courses = await coursesResponse.json();
      const videos = await videosResponse.json();

      // Calculate analytics
      const totalStudents = users.filter(user => user.role === 'student').length;
      const totalTeachers = users.filter(user => user.role === 'teacher').length;
      const totalAdmins = users.filter(user => user.role === 'admin').length;

      setAnalytics({
        totalUsers: users.length,
        totalCourses: courses.length,
        totalVideos: videos.length,
        totalStudents,
        totalTeachers,
        totalAdmins,
        recentActivity: [
          { type: 'user', action: 'New student registered', count: totalStudents, icon: FaGraduationCap, color: 'green' },
          { type: 'course', action: 'Course created', count: courses.length, icon: FaBook, color: 'purple' },
          { type: 'video', action: 'Video uploaded', count: videos.length, icon: FaVideo, color: 'blue' }
        ]
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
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
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 text-white py-6 px-6 rounded-xl shadow-xl mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <FaChartLine className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">System Analytics</h1>
              <p className="text-purple-100 text-sm">Overview of your learning management system</p>
            </div>
          </div>
        </div>

        {/* Main Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Total Users */}
          <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                <FaUsers className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.totalUsers}</p>
              </div>
            </div>
          </div>

          {/* Total Courses */}
          <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
                <FaBook className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.totalCourses}</p>
              </div>
            </div>
          </div>

          {/* Total Videos */}
          <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                <FaVideo className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Videos</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.totalVideos}</p>
              </div>
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-lg flex items-center justify-center">
                <FaChartLine className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">System Status</p>
                <p className="text-lg font-bold text-green-600">Healthy</p>
              </div>
            </div>
          </div>
        </div>

        {/* User Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* User Roles Distribution */}
          <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <FaUsers className="w-5 h-5 text-purple-600" />
              <span>User Distribution</span>
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FaGraduationCap className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-600">Students</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">{analytics.totalStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FaUserTie className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-gray-600">Teachers</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">{analytics.totalTeachers}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FaUserShield className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-gray-600">Admins</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">{analytics.totalAdmins}</span>
              </div>
            </div>
          </div>

          {/* Content Overview */}
          <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <FaBook className="w-5 h-5 text-purple-600" />
              <span>Content Overview</span>
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Courses Available</span>
                <span className="text-lg font-semibold text-gray-900">{analytics.totalCourses}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Videos Available</span>
                <span className="text-lg font-semibold text-gray-900">{analytics.totalVideos}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Avg Videos per Course</span>
                <span className="text-lg font-semibold text-gray-900">
                  {analytics.totalCourses > 0 ? Math.round(analytics.totalVideos / analytics.totalCourses) : 0}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <FaCalendar className="w-5 h-5 text-purple-600" />
            <span>System Overview</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analytics.recentActivity.map((activity, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 bg-${activity.color}-100 rounded-lg flex items-center justify-center`}>
                    <activity.icon className={`w-4 h-4 text-${activity.color}-600`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-lg font-bold text-gray-700">{activity.count}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-lg p-4 border border-purple-100 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center justify-center space-x-2 p-3 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors duration-200">
              <FaBook className="w-4 h-4" />
              <span>View All Courses</span>
            </button>
            <button className="flex items-center justify-center space-x-2 p-3 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors duration-200">
              <FaUsers className="w-4 h-4" />
              <span>Manage Users</span>
            </button>
            <button className="flex items-center justify-center space-x-2 p-3 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors duration-200">
              <FaVideo className="w-4 h-4" />
              <span>View Videos</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
