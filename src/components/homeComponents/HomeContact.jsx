import React from 'react';
import Link from 'next/link';

const HomeContact = ({ img }) => {
  return (
    <section
      className="py-28 min-h-[600px] relative overflow-hidden"
      style={{ 
        backgroundImage: `url(${img ? img : '/images/patrn.svg'})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center' 
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between">
          {/* Left Content */}
          <div className="w-full md:w-2/3 lg:w-3/4 mb-8 md:mb-0">
            <h6 className="text-yellow-500 text-xl md:text-2xl font-semibold mb-4 uppercase">
              Let’s Talk
            </h6>
            <h2 className="text-6xl md:text-7xl font-bold leading-tight">
              <span 
                className="text-transparent stroke-[1px] stroke-black" 
                style={{ WebkitTextStroke: '1px black' }}
              >
                Feel Free To
              </span>
              <br />
              <span className="px-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
                Reach Us
              </span>.
            </h2>
          </div>

          {/* Right Button */}
          <div className="w-full md:w-1/3 lg:w-1/4 text-center md:text-right">
            <Link
              href="/contact"
              className="inline-block px-10 py-4 border border-yellow-500 rounded-full text-yellow-500 text-lg md:text-xl font-medium hover:bg-yellow-500 hover:text-white transition"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
