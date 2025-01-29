import React from "react";
import Link from "next/link";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPaperPlane } from "react-icons/fa";

const HomeFooter = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Contact Us */}
          <div>
            <h5 className="text-yellow-500 text-xl font-semibold mb-6">Contact Us</h5>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-yellow-500 text-lg mr-3" />
                <div>
                  <h6 className="text-white font-medium">Office Address</h6>
                  <p>Egypt <br /></p>
                </div>
              </li>
              <li className="flex items-start">
                <FaEnvelope className="text-yellow-500 text-lg mr-3" />
                <div>
                  <h6 className="text-white font-medium">Email Us</h6>
                  <p>Info@forsaonline.com</p>
                </div>
              </li>
              <li className="flex items-start">
                <FaPhoneAlt className="text-yellow-500 text-lg mr-3" />
                <div>
                  <h6 className="text-white font-medium">Call Us</h6>
                  <p>+20-109-2041-291</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Recent Courses */}
          <div>
            <h5 className="text-yellow-500 text-xl font-semibold mb-6">Recent Courses</h5>
            <ul className="space-y-6">
              <li className="flex items-center">
                <img src="/images/course1.jpg" alt="Course 1" className="w-16 h-16 rounded-lg mr-4" />
                <div>
                  <Link href="/" className="text-white hover:text-yellow-500 font-medium">
                    Course One
                  </Link>
                  <p className="text-gray-400 text-sm">By Ahmed</p>
                </div>
              </li>
              <li className="flex items-center">
                <img src="/images/course2.jpg" alt="Course 2" className="w-16 h-16 rounded-lg mr-4" />
                <div>
                  <Link href="/" className="text-white hover:text-yellow-500 font-medium">
                    Course two
                  </Link>
                  <p className="text-gray-400 text-sm">By Ahmed</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Social & Subscribe */}
          <div className="text-center md:text-left">
            {/*<img src="/" alt="LMS Logo" className="w-36 mx-auto md:mx-0 mb-6" />*/}
            
            <div className="flex justify-center md:justify-start space-x-4 mb-6">
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaFacebookF /></a>
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaTwitter /></a>
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaInstagram /></a>
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaYoutube /></a>
            </div>

            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full py-3 pl-4 pr-12 rounded-full bg-gray-800 text-white outline-none"
              />
              <button className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full hover:bg-yellow-600">
                <FaPaperPlane />
              </button>
            </div>

            <p className="text-gray-400 text-sm mt-6">
              © 2024 Forsa Platform. Powered by <Link href="/" className="text-yellow-500 hover:text-white">SayTech</Link>.
            </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default HomeFooter;
