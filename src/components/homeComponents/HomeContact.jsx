import React from 'react';
import Link from 'next/link';

const HomeContact = ({ img }) => {
  return (
    <section
      className="py-16 md:py-28 min-h-[400px] md:min-h-[600px] relative overflow-hidden"
      style={{
        backgroundImage: `url(${img ? img : '/images/patrn.svg'})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between">
          {/* Left Content */}
          <div className="w-full lg:w-3/4 mb-6 md:mb-0 text-center lg:text-left">
            <h6 className="text-yellow-500 text-lg sm:text-xl md:text-2xl font-semibold mb-4 uppercase">
              Let’s Talk
            </h6>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span
                className="text-transparent stroke-[1px] stroke-black"
                style={{ WebkitTextStroke: '1px black' }}
              >
                Feel Free To
              </span>
              <br />
              <span className="inline-block px-2 sm:px-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
                Reach Us
              </span>
              .
            </h2>
          </div>

          {/* Right Button */}
          <div className="w-full lg:w-1/4 text-center">
            {/*<Link
            href="https://wa.me/01092041291"
            className="inline-block px-8 py-4 sm:px-10 sm:py-4 border border-yellow-500 rounded-full text-yellow-500 text-base sm:text-lg md:text-xl font-medium hover:bg-yellow-500 hover:text-white transition"
            >
            Get In Touch
            </Link>*/}
            <Link
            href="https://wa.me/01092041291"
            target="_blank"
            className="inline-block px-8 py-4 sm:px-10 sm:py-4 border border-yellow-500 rounded-full text-yellow-500 text-base sm:text-lg md:text-xl font-medium hover:bg-yellow-500 hover:text-white transition"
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
