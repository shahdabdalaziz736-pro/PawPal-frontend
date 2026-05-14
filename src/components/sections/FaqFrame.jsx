import React, { useState } from "react";
// استيراد الصورة واللوجو الموحد بناءً على هيكل ملفات مشروعك
import faqImg from "../../assets/images/faq.png";
import logoIcon from "../../assets/images/logo.svg";

const FaqFrame = () => {
  const faqData = [
    { 
      question: "How can I book a vet appointment through the website?",
      answer: "You can easily book an appointment by navigating to the 'Vets' section, selecting your preferred doctor, and choosing an available time slot that fits your schedule."
    },
    { 
      question: "What services are available for pets?",
      answer: "We offer a wide range of services including veterinary consultations, professional pet sitting, grooming, and personalized care plans for your furry friends."
    },
    { 
      question: "Is my pet's information safe on the platform?",
      answer: "Yes, we prioritize security. All pet health records and owner information are encrypted and stored securely within our private database."
    },
    { 
      question: "Is there a market where I can buy my pet's needs?",
      answer: "Absolutely! Our platform provides a big online market where you can find all you need for your pet."
    },
    { 
      question: "How do I choose the right sitter for my pets?",
      answer: "You can browse through sitter profiles, read verified reviews from other pet owners, and check their experience levels to find the perfect match for your pet's needs."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full min-h-screen bg-white flex items-center py-12 overflow-hidden font-sans">
      <div className="max-w-[1300px] mx-auto px-6 w-full">
        {/* تم تغيير التقسيم ليعطي مساحة أكبر للصورة (lg:w-[50%]) */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
          
          {/* الجزء الأيسر: الأسئلة */}
          <div className="w-full lg:w-[45%] text-left">
            <h2 className="text-[42px] font-bold text-[#363636] mb-10 flex items-center gap-3 tracking-tight">
              FAQ <img src={logoIcon} alt="paw" className="w-10 h-10 object-contain" />
            </h2>

            <div className="flex flex-col gap-[20px] w-full">
              {faqData.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index}
                    className="border border-[#EDEDED] rounded-[20px] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all overflow-hidden"
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full flex justify-between items-center px-7 py-5.5 text-left outline-none bg-white transition-colors group"
                    >
                      <span className={`text-[17px] font-medium tracking-wide pr-4 transition-colors ${isOpen ? "text-[#82A098]" : "text-[#2D2D2D]"} group-hover:text-[#82A098]`}>
                        {item.question}
                      </span>
                      
                      <span className={`text-[13px] text-[#A3A3A3] transition-transform duration-300 ${isOpen ? "rotate-180 text-[#82A098]" : ""}`}>
                        ▼
                      </span>
                    </button>

                    <div 
                      className={`overflow-hidden transition-all duration-400 ease-in-out ${isOpen ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <div className="px-7 pb-6 text-[#666] text-[15.5px] leading-relaxed border-t border-[#F9F9F9] pt-5">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* الجزء الأيمن: الصورة - تم تكبير المساحة (lg:w-[50%]) والـ max-w */}
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-end items-center">
            <img 
              src={faqImg} 
              alt="FAQ Pets" 
              className="w-full max-w-[580px] h-auto object-contain drop-shadow-sm transform hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default FaqFrame;