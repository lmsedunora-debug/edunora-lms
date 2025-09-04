import React from "react";
import Link from "next/link";
import { FaGraduationCap, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaArrowUp } from "react-icons/fa";

export default function HomeFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaGraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">EduNora</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Empowering students with innovative learning experiences. Join thousands of learners 
              who are already transforming their future with our comprehensive online courses.
            </p>
            
            {/* CTA Button */}
            <Link
              href="/student/register"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              <FaGraduationCap className="w-4 h-4 mr-2" />
              Start Learning Today
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-purple-400 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/student/register" className="text-gray-300 hover:text-purple-400 transition-colors duration-200">
                  Student Registration
                </Link>
              </li>
              <li>
                <Link href="/student/login" className="text-gray-300 hover:text-purple-400 transition-colors duration-200">
                  Student Login
                </Link>
              </li>
              <li>
                <Link href="/teacher/login" className="text-gray-300 hover:text-purple-400 transition-colors duration-200">
                  Teacher Login
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-gray-300 hover:text-purple-400 transition-colors duration-200">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <FaPhone className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">+20 123 456 7890</span>
              </li>
              <li className="flex items-start space-x-3">
                <FaEnvelope className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">info@edunora.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Cairo, Egypt</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="text-sm font-medium text-gray-400 mb-3">Follow Us</h5>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <FaFacebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <FaTwitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <FaLinkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 EduNora. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-purple-400 text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-purple-400 text-sm transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
      >
        <FaArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
