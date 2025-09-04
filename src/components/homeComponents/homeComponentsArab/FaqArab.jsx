import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";

export default function FaqArab() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "كيف أبدأ في التعلم؟",
      answer: "البدء سهل! ما عليك سوى التسجيل للحصول على حساب مجاني، واستكشف كتالوج دوراتنا، وسجل في الدورات التي تهمك. يمكنك البدء في التعلم فور التسجيل."
    },
    {
      question: "هل الدورات مجانية؟",
      answer: "نقدم دورات مجانية ومميزة. العديد من دوراتنا الأساسية مجانية تماماً، بينما قد تتطلب الدورات المتقدمة والمتخصصة التسجيل من خلال رموز الوصول أو الاشتراكات المدفوعة."
    },
    {
      question: "هل يمكنني التعلم بوتيرتي الخاصة؟",
      answer: "بالتأكيد! جميع دوراتنا ذاتية السرعة، مما يتيح لك التعلم متى وأينما كان مناسباً لك. يمكنك إيقاف التشغيل مؤقتاً وإعادة التشغيل ومراجعة المحتوى كما تريد."
    },
    {
      question: "ماذا لو احتجت مساعدة في دورة؟",
      answer: "نقدم دعم على مدار الساعة من خلال مركز المساعدة والمنتديات النقاشية والاتصال المباشر مع المعلمين. أنت لست وحدك في رحلة التعلم!"
    },
    {
      question: "هل أحصل على شهادة بعد إكمال الدورة؟",
      answer: "نعم! عند الانتهاء بنجاح من أي دورة، ستحصل على شهادة رقمية يمكنك مشاركتها في سيرتك الذاتية أو ملف LinkedIn أو محفظتك لعرض مهاراتك الجديدة."
    },
    {
      question: "هل يمكنني الوصول إلى الدورات على الأجهزة المحمولة؟",
      answer: "نعم! منصتنا متجاوبة بالكامل وتعمل بسلاسة على جميع الأجهزة بما في ذلك الهواتف الذكية والأجهزة اللوحية وأجهزة الكمبيوتر. يمكنك التعلم أثناء التنقل!"
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-600 rounded-full px-4 py-2 mb-4">
            <FaQuestionCircle className="w-4 h-4" />
            <span className="text-sm font-medium">الأسئلة الشائعة</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            الأسئلة المتكررة
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            ابحث عن إجابات للأسئلة الشائعة حول منصة التعلم لدينا وكيفية البدء.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-4 text-right flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 rounded-xl"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <FaChevronUp className="w-5 h-5 text-purple-500" />
                  ) : (
                    <FaChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              هل لا تزال لديك أسئلة؟
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              لا يمكنك العثور على الإجابة التي تبحث عنها؟ فريق الدعم لدينا هنا لمساعدتك في البدء.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:support@edunora.com"
                className="inline-flex items-center justify-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors duration-300"
              >
                اتصل بالدعم
              </a>
              <a
                href="/student/register"
                className="inline-flex items-center justify-center px-6 py-3 bg-white hover:bg-gray-50 text-purple-600 font-semibold rounded-xl border border-purple-200 transition-colors duration-300"
              >
                ابدأ مجاناً
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}