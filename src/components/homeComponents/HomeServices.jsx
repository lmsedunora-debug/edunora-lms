import React from "react";
import { AiOutlineBook, AiOutlineBulb, AiOutlineUsergroupAdd, AiOutlineCustomerService } from "react-icons/ai"; 

const servicesData = [
  {
    id: 1,
    icon: <AiOutlineBook className="text-5xl text-yellow-500" />,
    title: "Comprehensive Course Library",
    content: "Providing a vast collection of educational resources across multiple disciplines to enhance learning experiences."
  },
  {
    id: 2,
    icon: <AiOutlineBulb className="text-5xl text-yellow-500" />,
    title: "Interactive Learning Tools",
    content: "Offering AI-driven quizzes, live sessions, and collaborative projects to boost student engagement."
  },
  {
    id: 3,
    icon: <AiOutlineUsergroupAdd className="text-5xl text-yellow-500" />,
    title: "Personalized Learning Paths",
    content: "Empowering students with adaptive learning experiences based on progress, goals, and interests."
  },
  {
    id: 4,
    icon: <AiOutlineCustomerService className="text-5xl text-yellow-500" />,
    title: "24/7 Support & Mentorship",
    content: "Ensuring seamless guidance with dedicated mentors, discussion forums, and real-time assistance."
  }
];

const HomeServices = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h6 className="text-gray-500 text-sm sm:text-base uppercase tracking-widest">Our Services</h6>
          <h3 className="text-2xl sm:text-4xl font-bold text-gray-900">
            <span className="text-yellow-500">Empowering Learning</span> Through Innovation.
          </h3>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="bg-white shadow-lg rounded-xl p-6 md:p-8 flex items-center border border-gray-200 h-auto">
              {/* Icon */}
              <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-yellow-100 rounded-full mr-6">
                {service.icon}
              </div>

              {/* Service Content */}
              <div className="flex flex-col justify-center">
                <h6 className="text-lg md:text-xl font-semibold text-gray-800">{service.title}</h6>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-2">{service.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
