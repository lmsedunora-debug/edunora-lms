import React from "react";
import { AiOutlineBook, AiOutlineBulb, AiOutlineUsergroupAdd, AiOutlineCustomerService } from "react-icons/ai";

const servicesData = [
  {
    id: 1,
    icon: <AiOutlineBook className="text-5xl text-yellow-500" />,
    title: "مكتبة دورات شاملة",
    content: "نوفر مجموعة واسعة من الموارد التعليمية عبر تخصصات متعددة لتعزيز تجارب التعلم."
  },
  {
    id: 2,
    icon: <AiOutlineBulb className="text-5xl text-yellow-500" />,
    title: "أدوات تعليم تفاعلية",
    content: "نقدم اختبارات مدعومة بالذكاء الاصطناعي، جلسات مباشرة، ومشاريع تعاونية لتعزيز مشاركة الطلاب."
  },
  {
    id: 3,
    icon: <AiOutlineUsergroupAdd className="text-5xl text-yellow-500" />,
    title: "مسارات تعلم مخصصة",
    content: "نمكن الطلاب بتجارب تعلم تكيفية بناءً على التقدم والأهداف والاهتمامات."
  },
  {
    id: 4,
    icon: <AiOutlineCustomerService className="text-5xl text-yellow-500" />,
    title: "دعم ومرافقة على مدار الساعة",
    content: "نضمن التوجيه السلس مع مرشدين مخصصين، منتديات نقاشية، ومساعدة فورية."
  }
];

const HomeServicesArab = () => {
  return (
    <section className="py-16 bg-white" dir="rtl"> {/* Set RTL direction */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h6 className="text-gray-500 text-sm sm:text-base uppercase tracking-widest">خدماتنا</h6>
          <h3 className="text-2xl sm:text-4xl font-bold text-gray-900">
            <span className="text-yellow-500">تمكين التعلم</span> من خلال الابتكار.
          </h3>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="bg-white shadow-lg rounded-xl p-6 md:p-8 flex items-center border border-gray-200 h-auto">
              {/* Icon */}
              <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-yellow-100 rounded-full ml-6"> {/* Changed margin to ml-6 for RTL */}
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

export default HomeServicesArab;