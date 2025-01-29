/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";

const HomeIntro = ({ sliderRef }) => {
  return (
    <header ref={sliderRef} className="relative flex items-center justify-center min-h-screen bg-white">
      <div className="container mx-auto flex flex-col lg:flex-row items-center">
        {/* Left Content */}
        <div className="lg:w-1/2 flex flex-col items-start text-left">
          <div className="bg-[#002147] text-white text-sm px-4 py-1 rounded-full uppercase tracking-wide mb-4">
            Welcome to Forsa
          </div>
          <h1 className="text-4xl font-bold text-gray-900">
            Unlock <span className="text-yellow-500">Your Potential</span>, One Opportunity at a Time.
          </h1>
          <p className="text-gray-700 text-lg mt-4">
            At Forsa, we provide transformative learning experiences, empowering students, 
            teachers, and administrators with the tools to excel and achieve their goals.
          </p>
          <Link 
            href="/" 
            className="inline-block mt-6 px-6 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold rounded-md hover:bg-[#C89B3C] hover:text-white transition-all"
          >
            Explore More
          </Link>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 flex justify-center relative mt-8 lg:mt-0">
          <div className="absolute top-4 left-4 w-full h-full bg-yellow-500 rounded-lg transform rotate-2"></div>
          <div className="absolute top-2 left-2 w-full h-full bg-yellow-600 rounded-lg transform -rotate-2"></div>
          <img 
            src="/images/forsa-hero.jpg" 
            alt="Forsa LMS" 
            className="relative rounded-lg shadow-2xl"
          />
        </div>
      </div>
    </header>
  );
};

export default HomeIntro;
