import React from "react";
import { FaUsers, FaGraduationCap, FaVideo, FaAward } from "react-icons/fa";

export default function HomeNumber() {
  const stats = [
    {
      icon: FaUsers,
      number: "10,000+",
      label: "Active Students",
      description: "Learning and growing with us",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: FaGraduationCap,
      number: "500+",
      label: "Courses Available",
      description: "Expert-led content across all subjects",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: FaVideo,
      number: "2,000+",
      label: "Video Lessons",
      description: "High-quality educational content",
      color: "from-green-500 to-green-600"
    },
    {
      icon: FaAward,
      number: "95%",
      label: "Success Rate",
      description: "Students achieving their goals",
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto">
            See how we're transforming education and empowering learners worldwide
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 text-center"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>

              {/* Number */}
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-300">
                {stat.number}
              </div>

              {/* Label */}
              <h3 className="text-lg font-semibold text-white mb-2">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-purple-200 text-sm leading-relaxed">
                {stat.description}
              </p>

              {/* Hover Effect */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`w-full h-1 bg-gradient-to-r ${stat.color} rounded-full`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Join Our Growing Community
            </h3>
            <p className="text-purple-100 mb-6 text-lg leading-relaxed">
              Every day, more students are discovering the power of online learning. 
              Be part of this educational revolution and start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/student/register"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <FaGraduationCap className="w-5 h-5 mr-2" />
                Get Started Free
              </a>
              <a
                href="/student/login"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300 transform hover:scale-105"
              >
                Already a Student? Sign In
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
