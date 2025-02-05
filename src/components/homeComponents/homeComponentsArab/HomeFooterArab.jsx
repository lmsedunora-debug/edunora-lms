import React from "react";
import Link from "next/link";
import { 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaPaperPlane 
} from "react-icons/fa";

const HomeFooterArab = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-right">
          
          {/* تواصل معنا */}
          <div>
            <h5 className="text-yellow-500 text-xl font-semibold mb-6">تواصل معنا</h5>
            <ul className="space-y-4">
              <li className="flex items-start justify-end">
                <div>
                  <h6 className="text-white font-medium">عنوان المكتب</h6>
                  <p>مصر <br /></p>
                </div>
                <FaMapMarkerAlt className="text-yellow-500 text-lg ml-3" />
              </li>
              <li className="flex items-start justify-end">
                <div>
                  <h6 className="text-white font-medium">البريد الإلكتروني</h6>
                  <p>Info@forsaonline.com</p>
                </div>
                <FaEnvelope className="text-yellow-500 text-lg ml-3" />
              </li>
              <li className="flex items-start justify-end">
                <div>
                  <h6 className="text-white font-medium">اتصل بنا</h6>
                  <p>+20-109-2041-291</p>
                </div>
                <FaPhoneAlt className="text-yellow-500 text-lg ml-3" />
              </li>
            </ul>
          </div>

          {/* الدورات الحديثة */}
          <div>
            <h5 className="text-yellow-500 text-xl font-semibold mb-6">الدورات الحديثة</h5>
            <ul className="space-y-6">
              <li className="flex items-center justify-end">
                <div>
                  <Link href="/" className="text-white hover:text-yellow-500 font-medium">
                    الدورة الأولى
                  </Link>
                  <p className="text-gray-400 text-sm">بواسطة أحمد</p>
                </div>
                <img src="/images/course1.jpg" alt="Course 1" className="w-16 h-16 rounded-lg ml-4" />
              </li>
              <li className="flex items-center justify-end">
                <div>
                  <Link href="/" className="text-white hover:text-yellow-500 font-medium">
                    الدورة الثانية
                  </Link>
                  <p className="text-gray-400 text-sm">بواسطة أحمد</p>
                </div>
                <img src="/images/course2.jpg" alt="Course 2" className="w-16 h-16 rounded-lg ml-4" />
              </li>
            </ul>
          </div>

          {/* وسائل التواصل والاشتراك */}
          <div className="text-center md:text-right">
            
            <div className="flex justify-center md:justify-end space-x-4 mb-6">
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaFacebookF /></a>
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaTwitter /></a>
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaInstagram /></a>
              <a href="#" className="text-yellow-500 text-2xl hover:text-white"><FaYoutube /></a>
            </div>

            <div className="relative">
              <input 
                type="email" 
                placeholder="أدخل بريدك الإلكتروني" 
                className="w-full py-3 pr-4 pl-12 rounded-full bg-gray-800 text-white outline-none text-right"
              />
              <button className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full hover:bg-yellow-600">
                <FaPaperPlane />
              </button>
            </div>

            <p className="text-gray-400 text-sm mt-6">
              © 2024 منصة فرصة. تطوير بواسطة{" "}
              <Link href="/" className="text-yellow-500 hover:text-white">SayTech</Link>.
            </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default HomeFooterArab;
