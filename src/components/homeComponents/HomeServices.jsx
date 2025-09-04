import React from "react";
import { FaGraduationCap, FaVideo, FaUsers, FaCertificate, FaMobile, FaHeadset } from "react-icons/fa";

export default function HomeServices() {
  const services = [
    {
      icon: FaGraduationCap,
      title: "Expert-Led Courses",
      description: "Learn from industry professionals and certified instructors with real-world experience.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: FaVideo,
      title: "Interactive Videos",
      description: "Engage with high-quality video content, quizzes, and hands-on exercises.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: FaUsers,
      title: "Community Learning",
      description: "Connect with fellow students, share insights, and collaborate on projects.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: FaCertificate,
      title: "Certification",
      description: "Earn certificates upon completion to showcase your new skills and knowledge.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: FaMobile,
      title: "Learn Anywhere",
      description: "Access your courses on any device, anytime, anywhere with our mobile app.",
      color: "from-pink-500 to-pink-600"
    },
    {
      icon: FaHeadset,
      title: "24/7 Support",
      description: "Get help whenever you need it with our dedicated support team.",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our Learning Platform?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide everything you need to succeed in your learning journey, from expert content to personalized support.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Hover Effect */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`w-full h-1 bg-gradient-to-r ${service.color} rounded-full`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Learning?</h3>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Join thousands of students who are already transforming their careers with our platform.
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
              Explore Courses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
