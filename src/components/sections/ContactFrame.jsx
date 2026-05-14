import React, { useState } from "react";
// استيراد الصورة واللوجو الموحد بناءً على هيكل ملفات مشروعك
import contactImg from "../../assets/images/contactus.png";
import logoIcon from "../../assets/images/logo.svg";

const ContactFrame = () => {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Submitted:", formData);
    alert("Thank you for contacting PawPal! 🐾");
    setFormData({ userName: "", email: "", message: "" });
  };

  return (
    // استخدام min-h-screen و flex items-center لضمان التوسط العمودي والارتفاع الكامل
    <section className="w-full min-h-screen bg-white flex items-center py-12 overflow-hidden font-sans">
      {/* تكبير الحاوية لتصل لـ 1300px مثل صفحة الـ FAQ */}
      <div className="max-w-[1300px] mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
          
          {/* الجزء الأيسر: فورم التواصل (أخذ مساحة 45%) */}
          <div className="w-full lg:w-[45%] text-left">
            <h2 className="text-[42px] font-bold text-[#363636] mb-10 flex items-center gap-3 tracking-tight">
              Contact with Us <img src={logoIcon} alt="paw" className="w-10 h-10 object-contain" />
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
              
              {/* حقل اسم المستخدم */}
              <div className="flex flex-col gap-2">
                <label className="text-[18px] font-bold text-[#555] ml-1">User Name</label>
                <input
                  type="text"
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  placeholder="Enter Your Name"
                  required
                  className="w-full bg-white border border-[#EDEDED] rounded-[18px] px-6 py-4.5 outline-none focus:ring-2 focus:ring-[#82A098]/20 focus:border-[#82A098] transition-all text-[16px] text-[#363636] placeholder-gray-400 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                />
              </div>

              {/* حقل الإيميل */}
              <div className="flex flex-col gap-2">
                <label className="text-[18px] font-bold text-[#555] ml-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Your Email"
                  required
                  className="w-full bg-white border border-[#EDEDED] rounded-[18px] px-6 py-4.5 outline-none focus:ring-2 focus:ring-[#82A098]/20 focus:border-[#82A098] transition-all text-[16px] text-[#363636] placeholder-gray-400 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                />
              </div>

              {/* حقل الرسالة */}
              <div className="flex flex-col gap-2">
                <label className="text-[18px] font-bold text-[#555] ml-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows="4"
                  required
                  className="w-full bg-white border border-[#EDEDED] rounded-[18px] px-6 py-4.5 outline-none focus:ring-2 focus:ring-[#82A098]/20 focus:border-[#82A098] transition-all text-[16px] text-[#363636] placeholder-gray-400 resize-none shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                />
              </div>

              {/* زر الإرسال */}
              <button
                type="submit"
                className="w-full bg-[#333E3B] text-white py-4.5 rounded-[18px] font-bold text-[18px] hover:bg-black hover:shadow-xl active:scale-[0.98] transition-all mt-4 tracking-wide"
              >
                Submit
              </button>

            </form>
          </div>

          {/* الجزء الأيمن: صورة فورم التواصل (أخذ مساحة 50% وتكبير الصورة) */}
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-end items-center">
            <img 
              src={contactImg} 
              alt="Contact PawPal" 
              className="w-full max-w-[580px] h-auto object-contain drop-shadow-sm transform hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactFrame;