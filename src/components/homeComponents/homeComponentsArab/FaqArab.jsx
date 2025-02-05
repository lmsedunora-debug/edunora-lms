import React, { useState } from "react";

const faqData = [
  {
    question: "كيف يمكنك شراء دورة؟",
    answer:
      "يمكنك شراء دورة عن طريق الاتصال بنا عبر أرقام الهواتف المقدمة في صفحة 'اتصل بنا' وطلب الدورة التي ترغب في شرائها.",
  },
  {
    question: "كيف يمكنك استرداد كود في حسابك؟",
    answer:
      "يمكنك استرداد كود في حسابك عن طريق إدخال الكود في القسم المخصص في إعدادات ملفك الشخصي.",
  },
  {
    question: "كيف يمكنك عرض جميع الدورات المشتراة في حسابك؟",
    answer:
      "يمكنك رؤية جميع الدورات المشتراة في حسابك تحت قسم 'دوراتي' بعد تسجيل الدخول.",
  },
];

function FaqArab() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-20 px-8" dir="rtl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        {/* FAQ Section */}
        <div className="flex-1 bg-white p-10 rounded-lg shadow-2xl">
          <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">
            الأسئلة الشائعة
          </h2>
          <div className="space-y-8">
            {faqData.map((item, index) => (
              <div key={index} className="border rounded-lg">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-right px-8 py-6 bg-yellow-500 text-white font-semibold flex justify-between items-center rounded-t-lg hover:bg-yellow-600 transition-colors"
                >
                  {item.question}
                  <span>{openIndex === index ? "▲" : "▼"}</span>
                </button>
                {openIndex === index && (
                  <div className="p-8 bg-gray-50 text-gray-700 rounded-b-lg">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button className="bg-yellow-500 text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors">
              اتصل بالدعم
            </button>
          </div>
        </div>

        {/* YouTube Video Section */}
        <div className="flex-1">
          <div className="relative h-0 pb-[75%] rounded-lg shadow-2xl overflow-hidden">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your YouTube video ID
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqArab;