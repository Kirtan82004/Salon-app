import React, { useState } from "react";
import {
  Send,
  Sparkles,
  Heart,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";


function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFeedback("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFeedback("");
    setLoading(true);

    try {
      const res = await fetch(
        "https://salon-backend-p263.onrender.com/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setFeedbackType("success");
      setFeedback("Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        number: "",
        message: "",
      });
    } catch (error) {
      setFeedbackType("error");
      setFeedback("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "min-h-[53px] w-full rounded-[11px] border border-[#eadede] bg-[#fffaf8] px-4 py-[15px] font-['Poppins'] text-[13px] text-[#49343a] outline-none transition-all duration-300 placeholder:text-[12px] placeholder:text-[#b09ca2] focus:border-[#b45d72] focus:ring-[3px] focus:ring-[#b45d72]/10";

  const labelClass =
    "font-['Poppins'] text-[13px] font-semibold text-[#49343a]";

  return (
    <main className="w-full bg-[#fffaf8] px-5 md:px-[5%]">

      <section className="mx-auto w-full max-w-[1250px] px-4 pt-[55px] pb-[65px] sm:px-[22px] sm:pt-[70px] sm:pb-[80px] lg:px-[25px] lg:pt-20 lg:pb-[100px]">

        {/* HEADING */}
        <div className="mx-auto mb-[35px] max-w-[700px] text-center sm:mb-[50px]">

          <span className="mb-[18px] inline-flex items-center gap-2 font-['Poppins'] text-[9px] font-semibold tracking-[1.5px] text-[#984e60] sm:text-[11px] sm:tracking-[2px]">
            <Sparkles size={15} />
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1 className="m-0 font-['Playfair_Display'] text-[40px] font-medium leading-[1.2] text-[#49343a] sm:text-[50px] lg:text-[60px]">
            Let's{" "}
            <span className="italic text-[#984e60]">
              Connect
            </span>
          </h1>

          <p className="mx-auto mt-[18px] max-w-[540px] font-['Poppins'] text-xs leading-[1.9] text-[#85747a] sm:text-sm">
            Have a question or want to book a beauty
            experience? Send us a message and we will
            get back to you.
          </p>
        </div>

        {/* MAIN LAYOUT */}
        <div className="mx-auto grid w-full grid-cols-1 items-stretch gap-[18px] sm:gap-[25px] lg:grid-cols-[1.1fr_0.9fr]">

          {/* FORM PANEL */}
          <div className="w-full rounded-2xl border border-[#f0e4e4] bg-white px-5 py-[25px] shadow-[0_12px_40px_rgba(73,52,58,0.05)] sm:rounded-[20px] sm:p-10">

            <div className="mb-[30px]">
              <h2 className="m-0 mb-2 font-['Playfair_Display'] text-[25px] font-medium text-[#49343a] sm:text-[30px]">
                Send Us a Message
              </h2>

              <p className="m-0 font-['Poppins'] text-[11px] leading-[1.8] text-[#97858b] sm:text-xs">
                Fill out the form below to get in touch.
              </p>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-[19px] sm:gap-[22px]"
            >

              {/* NAME */}
              <div className="flex flex-col gap-[10px]">
                <label htmlFor="name" className={labelClass}>
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  className={inputClass}
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="flex flex-col gap-[10px]">
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  className={inputClass}
                  required
                />
              </div>

              {/* PHONE */}
              <div className="flex flex-col gap-[10px]">
                <label htmlFor="number" className={labelClass}>
                  Phone Number
                </label>

                <input
                  id="number"
                  type="tel"
                  name="number"
                  placeholder="Enter your phone number"
                  value={formData.number}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={15}
                  className={inputClass}
                  required
                />
              </div>

              {/* MESSAGE */}
              <div className="flex flex-col gap-[10px]">
                <label htmlFor="message" className={labelClass}>
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="min-h-[130px] w-full resize-y rounded-[11px] border border-[#eadede] bg-[#fffaf8] px-[13px] py-[13px] font-['Poppins'] text-xs leading-[1.8] text-[#49343a] outline-none transition-all duration-300 placeholder:text-[12px] placeholder:text-[#b09ca2] focus:border-[#b45d72] focus:ring-[3px] focus:ring-[#b45d72]/10 sm:px-4 sm:py-[15px] sm:text-[13px]"
                  required
                />
              </div>

              {/* FEEDBACK */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-[10px] px-[15px] py-[13px] font-['Poppins'] text-[13px] leading-[1.7] ${
                    feedbackType === "success"
                      ? "border border-[#d5ebd9] bg-[#eef8f0] text-[#356b4b]"
                      : "border border-[#f1d5d9] bg-[#fff0f1] text-[#a03e4d]"
                  }`}
                >
                  {feedback}
                </div>
              )}

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="flex min-h-[53px] w-full items-center justify-between gap-[15px] rounded-[11px] border-0 bg-[#984e60] px-5 py-[15px] font-['Poppins'] text-xs font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7f3e50] disabled:cursor-not-allowed disabled:opacity-70 sm:min-h-[55px] sm:text-[13px]"
              >
                <span>
                  {loading ? "Sending Message..." : "Send Message"}
                </span>

                {!loading && <Send size={18} className="shrink-0" />}
              </button>

              {/* NOTE */}
              <p className="m-0 flex items-center justify-center gap-2 text-center font-['Poppins'] text-[11px] leading-[1.7] text-[#99888d]">
                <Heart size={14} className="shrink-0 text-[#b45d72]" />
                We look forward to hearing from you.
              </p>
            </form>
          </div>

          {/* VISUAL PANEL */}
          <aside className="relative min-h-[480px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#d9b9b9] via-[#c795a0] to-[#984e60] sm:min-h-[500px] lg:min-h-[650px] lg:rounded-[20px]">

            {/* DECORATIVE CIRCLES */}
            <div className="pointer-events-none absolute -top-[120px] -right-[130px] h-[350px] w-[350px] rounded-full border border-white/25" />

            <div className="pointer-events-none absolute -bottom-[100px] -left-[100px] h-[300px] w-[300px] rounded-full border border-white/20" />

            {/* VISUAL OVERLAY */}
            <div className="relative z-[1] flex min-h-[480px] flex-col justify-between p-[25px] text-white sm:min-h-[500px] sm:p-[35px] lg:min-h-[650px]">

              {/* TOP */}
              <div className="relative z-[2]">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/35 px-[13px] py-[10px] font-['Poppins'] text-[9px] tracking-[1px] text-white sm:text-[10px] sm:tracking-[1.5px]">
                  <Sparkles size={14} />
                  BEAUTY • ELEGANCE • YOU
                </span>
              </div>

              {/* CONTENT */}
              <div className="relative z-[2] my-10 sm:my-[45px]">
                <h2 className="m-0 font-['Playfair_Display'] text-[38px] font-normal leading-[1.3] text-white sm:text-[43px] lg:text-[48px]">
                  Your beauty journey
                  <span className="block italic">
                    starts here.
                  </span>
                </h2>

                <p className="mt-[18px] mb-0 max-w-[350px] font-['Poppins'] text-xs leading-[1.9] text-white/90 sm:text-[13px]">
                  We are here to help you feel confident,
                  beautiful and special.
                </p>
              </div>

              {/* CONTACT DETAILS */}
              <div className="relative z-[2] flex flex-col gap-5 sm:gap-[25px]">

                {/* EMAIL */}
                <div className="flex items-center gap-[15px]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] border border-white/35 bg-white/10 text-white sm:h-[45px] sm:w-[45px]">
                    <Mail size={18} />
                  </div>

                  <div>
                    <span className="mb-[5px] block font-['Poppins'] text-[10px] font-semibold tracking-[1.5px] text-white/80">
                      EMAIL
                    </span>
                    <p className="m-0 font-['Poppins'] text-xs leading-[1.7] text-white">
                      Contact us through our message form
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <div className="flex items-center gap-[15px]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] border border-white/35 bg-white/10 text-white sm:h-[45px] sm:w-[45px]">
                    <Phone size={18} />
                  </div>

                  <div>
                    <span className="mb-[5px] block font-['Poppins'] text-[10px] font-semibold tracking-[1.5px] text-white/80">
                      PHONE
                    </span>
                    <p className="m-0 font-['Poppins'] text-xs leading-[1.7] text-white">
                      Get in touch for beauty enquiries
                    </p>
                  </div>
                </div>

                {/* STUDIO */}
                <div className="flex items-center gap-[15px]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] border border-white/35 bg-white/10 text-white sm:h-[45px] sm:w-[45px]">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <span className="mb-[5px] block font-['Poppins'] text-[10px] font-semibold tracking-[1.5px] text-white/80">
                      STUDIO
                    </span>
                    <p className="m-0 font-['Poppins'] text-xs leading-[1.7] text-white">
                      Sangeeta Negi Makeover Studio
                    </p>
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div className="relative z-[2] mt-[30px] flex items-center gap-[9px] border-t border-white/30 pt-[22px] font-['Poppins'] text-[11px] text-white">
                <Heart size={16} />
                <span>Made with love & beauty</span>
              </div>

            </div>
          </aside>
        </div>
      </section>

{/* Premium Bottom CTA */}
<section className="relative mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-[#49343a] via-[#713e4d] to-[#984e60] px-6 py-14 text-center shadow-xl sm:px-12 md:py-20">

  {/* Decorative Elements */}
  <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
  <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full border border-white/10" />

  <div className="relative z-10 mx-auto max-w-2xl">

    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-['Poppins'] text-[11px] font-medium tracking-[2px] text-[#f6dfe3]">
      <Sparkles size={14} />
      YOUR BEAUTY JOURNEY STARTS HERE
    </span>

    <h2 className="mb-5 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
      Ready to Feel
      <span className="block italic text-[#f2c8d1]">
        Beautiful & Confident?
      </span>
    </h2>

    <p className="mx-auto mb-9 max-w-xl font-['Poppins'] text-sm leading-7 text-white/75 sm:text-base">
      Let us create a look that celebrates your unique beauty.
      Book your appointment and make your special moments unforgettable.
    </p>

    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">

      <NavLink
        to="/getservice"
        className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-['Poppins'] text-sm font-semibold text-[#984e60] no-underline transition-all duration-300 hover:-translate-y-1 hover:bg-[#f6e9e7] hover:shadow-lg sm:w-auto"
      >
        Book Your Appointment
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </NavLink>

      <NavLink
        to="/contact"
        className="inline-flex w-full items-center justify-center rounded-full border border-white/40 px-8 py-4 font-['Poppins'] text-sm font-medium text-white no-underline transition-all duration-300 hover:bg-white/10 sm:w-auto"
      >
        Get in Touch
      </NavLink>

    </div>

    <div className="mt-10 flex items-center justify-center gap-2 font-['Poppins'] text-xs tracking-wide text-white/60">
      <Heart size={14} className="fill-[#f2c8d1] text-[#f2c8d1]" />
      Made with love, for your beauty
    </div>

  </div>
</section>

    </main>
  );
}

export default ContactForm;