import React from "react";
import CountUp from "react-countup";
import { FaSmile, FaChalkboardTeacher, FaVideo } from "react-icons/fa";

const HomeNumbers = () => {
  const lmsData = [
    {
      id: 1,
      icon: <FaSmile className="text-yellow-500 text-5xl sm:text-6xl mx-auto mb-4" />,
      content: "Students enrolled in various courses.",
      value: 2400,
    },
    {
      id: 2,
      icon: <FaChalkboardTeacher className="text-yellow-500 text-5xl sm:text-6xl mx-auto mb-4" />,
      content: "Dedicated teachers guiding students.",
      value: 133,
    },
    {
      id: 3,
      icon: <FaVideo className="text-yellow-500 text-5xl sm:text-6xl mx-auto mb-4" />,
      content: "Educational videos available on the platform.",
      value: 46,
    },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h6 className="text-black font-semibold text-base sm:text-lg mb-2">FUN FACTS</h6>
          <h3 className="text-yellow-500 font-bold text-3xl sm:text-5xl">
            Empowering education
            <br />
            through technology.
          </h3>
        </div>

        {/* Numbers Section */}
        <div className="flex flex-wrap justify-center gap-6">
          {lmsData.map((item) => (
            <div
              key={item.id}
              className="w-full sm:w-1/2 lg:w-1/3 p-4 text-center"
            >
              <div className="bg-white shadow-lg rounded-2xl p-6">
                {item.icon}
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-800">
                  <CountUp start={0} end={item.value} duration={3} />
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mt-2">{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeNumbers;
