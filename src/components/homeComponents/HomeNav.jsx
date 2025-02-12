/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

const HomeNavbar = ({ lr, nr, theme, darkLogoPath, lightLogoPath }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav
      ref={nr}
      className={`navbar pr-2 py-2 ${
        theme === "themeL" ? "bg-white text-black" : "bg-gray-800 text-white"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="logo">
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
          } lg:static lg:translate-x-0 lg:flex lg:flex-row lg:items-center lg:space-x-8 lg:bg-transparent lg:h-auto lg:justify-end`}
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
            href="/student/login"
            className="text-lg mb-4 lg:mb-0 text-black hover:text-yellow-500"
            onClick={() => setMenuOpen(false)} // Close menu on click
          >
            Student
          </Link>
          <Link
            href="/teacher/login"
            className="text-lg mb-4 lg:mb-0 text-black hover:text-yellow-500"
            onClick={() => setMenuOpen(false)} // Close menu on click
          >
            Teacher
          </Link>
          <Link
            href="/admin/login"
            className="text-lg mb-4 lg:mb-0 text-black hover:text-yellow-500"
            onClick={() => setMenuOpen(false)} // Close menu on click
          >
            Admin
          </Link>

          <Link
            href="/home"
            className="text-lg text-black hover:text-yellow-500"
            onClick={() => setMenuOpen(false)} // Close menu on click
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg"
              alt="Egypt Flag"
              className="w-8 h-5 inline-block"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default HomeNavbar;
