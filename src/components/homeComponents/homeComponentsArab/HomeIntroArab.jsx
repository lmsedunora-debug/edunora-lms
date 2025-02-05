/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";

const HomeIntroArab = ({ sliderRef }) => {
  return (
    <header 
      ref={sliderRef} 
      className="relative flex items-center justify-center min-h-screen bg-white"
      dir="rtl" // Set text direction to RTL for Arabic layout
    >
      <div className="container mx-auto flex flex-col lg:flex-row items-center">
        {/* Left Content */}
        <div className="lg:w-1/2 flex flex-col items-start text-right"> {/* Use items-start for proper RTL alignment */}
          <div className="bg-[#002147] text-white text-sm px-4 py-1 rounded-full uppercase tracking-wide mb-4">
            مرحبًا بكم في فرصة
          </div>
          <h1 className="text-4xl font-bold text-gray-900">
            اكتشف <span className="text-yellow-500">إمكانياتك</span>، فرصة تلو الأخرى.
          </h1>
          <p className="text-gray-700 text-lg mt-4">
            في فرصة، نقدم تجارب تعليمية تحويلية، نمكن الطلاب والمعلمين والإداريين بالأدوات 
            اللازمة للتفوق وتحقيق أهدافهم.
          </p>
          <Link 
            href="/" 
            className="inline-block mt-6 px-6 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold rounded-md hover:bg-[#C89B3C] hover:text-white transition-all"
          >
            اكتشف المزيد
          </Link>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 flex justify-center relative mt-8 lg:mt-0">
          <div className="absolute top-4 left-4 w-full h-full bg-yellow-500 rounded-lg transform rotate-2"></div> {/* Adjusted for RTL */}
          <div className="absolute top-2 left-2 w-full h-full bg-yellow-600 rounded-lg transform -rotate-2"></div> {/* Adjusted for RTL */}
          <img 
            src="/images/forsa-hero.jpg" 
            alt="نظام إدارة التعلم فرصة" 
            className="relative rounded-lg shadow-2xl"
          />
        </div>
      </div>
    </header>
  );
};

export default HomeIntroArab;