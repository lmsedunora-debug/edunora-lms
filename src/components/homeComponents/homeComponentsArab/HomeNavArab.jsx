/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGraduationCap, FaUserTie, FaUserShield } from "react-icons/fa";

const HomeNavbarArab = ({ lr, nr, theme, darkLogoPath, lightLogoPath }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav
      ref={nr}
      className={`navbar pr-2 py-4 ${
        theme === "themeL" ? "bg-white text-black shadow-lg" : "bg-gray-800 text-white"
      }`}
      dir="rtl"
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <Link href="/home" className="logo">
          <img
            ref={lr}
            src={theme === "themeL" ? darkLogoPath : lightLogoPath}
            alt="logo"
            className="sm:h-32 h-[7rem] w-auto"
          />
        </Link>

        {/* Hamburger Menu for Mobile */}
        <button
          className="lg:hidden text-3xl focus:outline-none"
          onClick={toggleMenu}
        >
          <FiMenu />
        </button>

        {/* Navigation Links */}
        <div
          className={`fixed top-0 left-0 w-full h-full bg-white z-50 flex flex-col items-center justify-center transition-transform transform ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          } lg:static lg:translate-x-0 lg:flex lg:flex-row lg:items-center lg:space-x-6 lg:bg-transparent lg:h-auto lg:justify-end`}
        >
          {/* Close Icon for Mobile */}
          <button
            className="absolute top-5 right-5 text-black text-3xl lg:hidden focus:outline-none"
            onClick={toggleMenu}
          >
            <FiX />
          </button>

          {/* Links */}
          <Link
            href="/student/register"
            className="text-lg mb-4 lg:mb-0 text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-2"
            onClick={() => setMenuOpen(false)}
          >
            <FaGraduationCap className="w-4 h-4" />
            <span>انضم الآن</span>
          </Link>
          
          <Link
            href="/student/login"
            className="text-lg mb-4 lg:mb-0 text-gray-700 hover:text-purple-600 font-medium flex items-center space-x-2"
            onClick={() => setMenuOpen(false)}
          >
            <FaGraduationCap className="w-4 h-4" />
            <span>دخول الطالب</span>
          </Link>
          
          <Link
            href="/teacher/login"
            className="text-lg mb-4 lg:mb-0 text-gray-700 hover:text-purple-600 font-medium flex items-center space-x-2"
            onClick={() => setMenuOpen(false)}
          >
            <FaUserTie className="w-4 h-4" />
            <span>دخول المعلم</span>
          </Link>
          
          <Link
            href="/admin/login"
            className="text-lg mb-4 lg:mb-0 text-gray-700 hover:text-purple-600 font-medium flex items-center space-x-2"
            onClick={() => setMenuOpen(false)}
          >
            <FaUserShield className="w-4 h-4" />
            <span>دخول المدير</span>
          </Link>

          {/* Language Switcher */}
          <Link
            href="/"
            className="text-lg text-gray-700 hover:text-purple-600 flex items-center space-x-2"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg"
              alt="UK Flag"
              className="w-6 h-4 inline-block"
            />
            <span className="hidden lg:inline">English</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default HomeNavbarArab;
