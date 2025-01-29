/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";

const HomeNavbar = ({ lr, nr, theme, darkLogoPath, lightLogoPath }) => {
  return (
    <nav
      ref={nr}
      className={`navbar flex items-center justify-between px-4 py-2 ${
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
            className="h-16 w-auto" // Adjusted height for larger logo
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-col lg:flex-row items-center space-y-2 lg:space-y-0 lg:space-x-8">
          <Link href="/student/login" className="text-base hover:text-yellow-500">
            Student
          </Link>
          <Link href="/teacher/login" className="text-base hover:text-yellow-500">
            Teacher
          </Link>
          <Link href="/admin/login" className="text-base hover:text-yellow-500">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default HomeNavbar;
