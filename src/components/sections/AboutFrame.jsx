import React from "react";
// استيراد الصور بناءً على هيكل ملفاتك
import aboutImg from "../../assets/images/aboutus.png";
import logoIcon from "../../assets/images/logo.svg";

const AboutFrame = () => {
  const reasons = [
    {
      id: "01",
      title: "All-in-One place",
      desc: "From health and grooming to sitting and boarding.",
    },
    {
      id: "02",
      title: "Trusted Experts",
      desc: "Verified vets and sitters who truly care about your pets.",
    },
    {
      id: "03",
      title: "Chatbot Assistant",
      desc: "Get instant answers, pet care tips, and quick booking help.",
    },
    {
      id: "04",
      title: "Pet-First Approach",
      desc: "Your pet’s comfort, and happiness are always our priority.",
    },
  ];

  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* الجزء العلوي: About Us */}
        <div className="flex flex-col md:flex-row items-end gap-12 mb-0">
          <div className="flex-1 text-left pb-6">
            <h2 className="text-[42px] font-bold text-[#363636] mb-6 flex items-center gap-3">
              About Us <img src={logoIcon} alt="paw" className="w-10 h-10" />
            </h2>
            <p className="text-[24px] text-[#555] leading-relaxed max-w-[550px]">
              We care about your pets as much as you do, Our mission is to make
              pet care easier, safer, and more accessible – from finding trusted
              vets and sitters to booking grooming and boarding services, all in
              one place.
            </p>
          </div>

          <div className="flex-1 flex justify-center relative">
            <img 
              src={aboutImg} 
              alt="About PawPal" 
              className="w-full max-w-[550px] object-contain transform scale-125 translate-y-20 origin-bottom"
            />
          </div>
        </div>

        {/* الجزء السفلي: Why Choose Us */}
        <div className="mt-4 relative z-10">
          <h2 className="text-[42px] font-bold text-[#363636] mb-12">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 relative">
            
            {/* الخط الفاصل الرأسي */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-[#363636]"></div>

            {reasons.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <span className="text-[22px] font-bold text-[#82A098]">
                  {item.id}
                </span>
                <div>
                  <h4 className="text-[24px] font-bold text-[#555] mb-2">
                    {item.title}:{" "}
                    <span className="font-medium text-[24px] text-[#555]">
                      {item.desc}
                    </span>
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutFrame;