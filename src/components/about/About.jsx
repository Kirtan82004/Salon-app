import React from "react";
import {
  Sparkles,
  Heart,
  Award,
  ArrowRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";

function About() {
  return (
    <main className="w-full bg-[#fffaf8] px-5 md:px-[5%] md:py-20">
      <section className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Image Side */}
        <div className="group relative mx-auto w-full max-w-[550px]">
          <div className="relative overflow-hidden rounded-[28px]">
            <img
              src="/bridal-editorial.jpg"
              alt="Sangeeta Negi Makeover Studio"
              className="h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[520px]"
            />
          </div>

          {/* Image Badge */}
          <div className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/90 px-5 py-3 font-['Poppins'] text-sm font-medium text-[#984e60] shadow-lg backdrop-blur-md">
            <Sparkles size={18} />
            <span>Beauty & Elegance</span>
          </div>
        </div>

        {/* Content Side */}
        <div className="flex flex-col items-start">

          {/* Eyebrow */}
          <span className="mb-5 inline-flex items-center gap-2 font-['Poppins'] text-xs font-semibold tracking-[3px] text-[#a75b70]">
            <Sparkles size={15} />
            ABOUT OUR STUDIO
          </span>

          {/* Heading */}
          <h1 className="mb-6 font-['Playfair_Display'] text-4xl font-semibold leading-[1.2] text-[#49343a] sm:text-5xl lg:text-[52px]">
            Beauty is our passion,
            <span className="block text-[#984e60]">
              confidence is our goal.
            </span>
          </h1>

          {/* Description */}
          <p className="mb-5 font-['Poppins'] text-sm leading-8 text-[#766269] sm:text-base">
            At <strong className="font-semibold text-[#49343a]">Sangeeta Negi Makeover Studio</strong>,
            we believe in bringing out the best in you.
            Our team is dedicated to creating beautiful
            experiences and enhancing your natural beauty
            through personalized beauty services.
          </p>

          <p className="mb-8 font-['Poppins'] text-sm leading-8 text-[#766269] sm:text-base">
            With a passion for beauty and an eye for detail,
            we focus on making every client feel confident,
            comfortable and beautiful. Our mission is to
            make every beauty experience memorable.
          </p>

          {/* Highlights */}
          <div className="mb-9 grid w-full grid-cols-1 gap-6 sm:grid-cols-2">

            {/* Highlight 1 */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f6e9e7] text-[#984e60]">
                <Heart size={20} />
              </div>

              <div>
                <h3 className="mb-1 font-['Playfair_Display'] text-lg font-semibold text-[#49343a]">
                  Personalized Care
                </h3>
                <p className="font-['Poppins'] text-xs leading-6 text-[#8a7279]">
                  Beauty experiences tailored to you.
                </p>
              </div>
            </div>

            {/* Highlight 2 */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f6e9e7] text-[#984e60]">
                <Award size={20} />
              </div>

              <div>
                <h3 className="mb-1 font-['Playfair_Display'] text-lg font-semibold text-[#49343a]">
                  Attention to Detail
                </h3>
                <p className="font-['Poppins'] text-xs leading-6 text-[#8a7279]">
                  Every look crafted with care.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <NavLink
            to="/getservice"
            className="group inline-flex items-center gap-3 rounded-full bg-[#984e60] px-7 py-4 font-['Poppins'] text-sm font-medium text-white no-underline shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#7f3f50] hover:shadow-xl"
          >
            <span>Book Your Appointment</span>
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </NavLink>

          {/* Signature */}
          <div className="mt-8 border-l-2 border-[#d8aeb6] pl-4">
            <span className="font-['Playfair_Display'] text-lg italic text-[#984e60]">
              Beauty. Confidence. You.
            </span>
          </div>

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

export default About;