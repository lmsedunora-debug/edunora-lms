/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGraduationCap, FaUserTie, FaUserShield } from "react-icons/fa";

const HomeNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src="/images/edunora-logo.png"
              alt="EduNora Logo"
              className="w-24 h-26"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              href="/student/register"
              className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-md hover:bg-purple-700 transition-colors duration-200"
            >
              Join Now
            </Link>
            
            <Link
              href="/student/login"
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
            >
              Student Login
            </Link>
            
            <Link
              href="/teacher/login"
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
            >
              Teacher Login
            </Link>
            
            <Link
              href="/admin/login"
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
            >
              Admin Login
            </Link>

            {/* Language Switcher */}
            <Link
              href="/home"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg"
                alt="Egypt Flag"
                className="w-4 h-3 rounded"
              />
              <span>العربية</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-600 hover:text-gray-900 focus:outline-none"
            onClick={toggleMenu}
          >
            <FiMenu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}
      >
        <div className="px-4 py-6 space-y-4 border-t border-gray-100">
          <Link
            href="/student/register"
            className="block w-full px-4 py-3 bg-purple-600 text-white text-center font-medium rounded-md hover:bg-purple-700 transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            Join Now
          </Link>
          
          <Link
            href="/student/login"
            className="block px-4 py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            Student Login
          </Link>
          
          <Link
            href="/teacher/login"
            className="block px-4 py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            Teacher Login
          </Link>
          
          <Link
            href="/admin/login"
            className="block px-4 py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            Admin Login
          </Link>

          {/* Mobile Language Switcher */}
          <Link
            href="/home"
            className="flex items-center justify-center space-x-2 px-4 py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg"
              alt="Egypt Flag"
              className="w-4 h-3 rounded"
            />
            <span>العربية</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default HomeNavbar;
