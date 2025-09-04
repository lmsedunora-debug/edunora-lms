import React from "react";
import { FaGraduationCap, FaVideo, FaUsers, FaCertificate, FaMobile, FaHeadset } from "react-icons/fa";

export default function HomeServicesArab() {
  const services = [
    {
      icon: FaGraduationCap,
      title: "دورات بقيادة خبراء",
      description: "تعلم من متخصصين في المجال ومعلمين معتمدين بخبرة عملية حقيقية.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: FaVideo,
      title: "فيديوهات تفاعلية",
      description: "تفاعل مع محتوى فيديو عالي الجودة واختبارات وتمارين عملية.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: FaUsers,
      title: "التعلم المجتمعي",
      description: "تواصل مع زملاء الدراسة وشارك الأفكار وتعاون في المشاريع.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: FaCertificate,
      title: "الشهادات",
      description: "احصل على شهادات عند الانتهاء لعرض مهاراتك ومعرفتك الجديدة.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: FaMobile,
      title: "تعلم في أي مكان",
      description: "احصل على دوراتك على أي جهاز وفي أي وقت مع تطبيقنا المحمول.",
      color: "from-pink-500 to-pink-600"
    },
    {
      icon: FaHeadset,
      title: "دعم على مدار الساعة",
      description: "احصل على المساعدة متى احتجتها مع فريق الدعم المخصص لدينا.",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section className="py-20 bg-gray-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            لماذا تختار منصة التعلم لدينا؟
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نقدم كل ما تحتاجه للنجاح في رحلة التعلم، من محتوى خبير إلى دعم مخصص.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Hover Effect */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`w-full h-1 bg-gradient-to-r ${service.color} rounded-full`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">هل أنت مستعد لبدء التعلم؟</h3>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              انضم إلى آلاف الطلاب الذين يحولون بالفعل حياتهم المهنية مع منصتنا.
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
              استكشف الدورات
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}