import React from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

function Hero() {
  return (
    <main className="w-full overflow-hidden bg-[#fffaf8]">
      <section
        id="hero"
        className="mx-auto grid min-h-[620px] max-w-[1250px] grid-cols-1 items-center gap-[45px] px-[6%] py-[55px] md:grid-cols-2 md:gap-[35px] md:px-[5%] md:py-[60px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[60px] lg:py-[70px]"
      >
        {/* Left Content */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">

          <span className="mb-[18px] flex items-center justify-center gap-2 font-['Poppins'] text-[13px] font-medium tracking-[1px] text-[#b45d72] md:mb-6 md:justify-start">
            <Sparkles size={16} />
            Beauty · Elegance · Confidence
          </span>

          <h1 className="m-0 font-['Playfair_Display'] text-[clamp(40px,11vw,58px)] font-semibold leading-[1.15] text-[#49343a] md:text-[clamp(38px,5vw,55px)] lg:text-[clamp(42px,5.5vw,72px)]">
            Discover Your
            <span className="block italic text-[#a75b70]">
              Beautiful Self
            </span>
          </h1>

          <p className="mt-5 max-w-[520px] font-['Poppins'] text-[14px] leading-[1.9] text-[#766269] md:mt-[25px] md:text-[15px]">
            Welcome to Sangeeta Negi Makeover Studio, where beauty,
            elegance and confidence come together. Let us create a look
            that makes every moment unforgettable.
          </p>

          <p className="mt-[5px] font-['Poppins'] text-[13px] font-medium text-[#984e60] md:text-[14px]">
            Your ultimate destination for beauty and relaxation.
          </p>

          {/* Buttons */}
          <div className="mt-[30px] flex flex-wrap items-center justify-center gap-3 md:justify-start md:gap-[18px]">

            <NavLink
              to="/getservice"
              className="inline-flex items-center justify-center gap-3 rounded-[5px] bg-[#984e60] px-[18px] py-[13px] font-['Poppins'] text-[13px] font-medium text-white no-underline transition-all duration-300 hover:-translate-y-[3px] hover:bg-[#7f3f50] md:px-6 md:py-[15px] md:text-sm"
            >
              Book Your Appointment
              <ArrowRight size={18} />
            </NavLink>

            <NavLink
              to="/services"
              className="inline-flex items-center justify-center rounded-[5px] border border-[#d8aeb6] px-[18px] py-[13px] font-['Poppins'] text-[13px] font-medium text-[#984e60] no-underline transition-all duration-300 hover:bg-[#f6e9e7] md:px-[22px] md:py-[14px] md:text-sm"
            >
              Explore Services
            </NavLink>

          </div>

          {/* Bottom Details */}
          <div className="mt-[30px] flex flex-wrap items-center justify-center gap-[10px] font-['Poppins'] text-xs tracking-[1px] text-[#8a7279] md:mt-[45px] md:justify-start md:gap-[14px]">
            <span>Makeup</span>
            <span className="text-[#b45d72]">✦</span>
            <span>Hair Styling</span>
            <span className="text-[#b45d72]">✦</span>
            <span>Beauty</span>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto w-full max-w-[350px] md:max-w-[480px]">

          <div className="flex aspect-[4/5] min-h-0 w-full items-center justify-center overflow-hidden rounded-t-[48%] rounded-b-lg border border-[#ead2d0] bg-[#f3e3e0] md:min-h-[320px] lg:min-h-[400px]">
            <img
              className="h-4/5 w-4/5 object-contain"
              src="/Sangeeta.png"
              alt="Sangeeta Negi Makeover Studio"
            />
          </div>

          {/* Floating Text */}
          <div className="absolute right-[-5px] bottom-5 flex flex-col gap-[5px] rounded-md bg-white px-[18px] py-[15px] shadow-[0_10px_30px_rgba(80,40,40,0.10)] md:right-[-10px] md:bottom-[35px] md:px-[25px] md:py-5">

            <span className="font-['Poppins'] text-[11px] uppercase tracking-[2px] text-[#b45d72]">
              Beauty
            </span>

            <strong className="font-['Playfair_Display'] text-lg font-medium text-[#49343a] md:text-[21px]">
              Starts with you.
            </strong>

          </div>
        </div>
      </section>
    </main>
  );
}

export default Hero;
