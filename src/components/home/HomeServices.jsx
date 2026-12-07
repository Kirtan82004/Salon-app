
import React from "react";
import services from "../../Data/services.json";
import { Sparkles, ArrowRight, Heart } from "lucide-react";
import { NavLink } from "react-router-dom";

function HomeServices() {
  const homeServices = services.slice(0, 6);

  return (
    <main className="w-full bg-[#fffaf8] px-5 py-16 md:px-[5%] md:py-20">
      <section className="mx-auto max-w-[1250px]">

        {/* Heading */}
        <div className="mb-12 text-center md:mb-14">

          <span className="mb-4 inline-flex items-center gap-2 font-['Poppins'] text-[12px] font-medium tracking-[2px] text-[#b45d72]">
            <Sparkles size={15} />
            BEAUTY & ELEGANCE
          </span>

          <h1 className="font-['Playfair_Display'] text-4xl font-semibold text-[#49343a] md:text-5xl">
            Our <span className="italic text-[#a75b70]">Services</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[550px] font-['Poppins'] text-sm leading-7 text-[#766269] md:text-[15px]">
            Discover beauty services designed to enhance
            your natural beauty and make every moment special.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {homeServices.map((service, index) => (
            <article
              key={service.id ?? index}
              className="group flex flex-col justify-between rounded-xl border border-[#ead2d0] bg-white p-6 shadow-[0_5px_20px_rgba(80,40,40,0.04)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(80,40,40,0.10)] md:p-8"
            >

              {/* Card Top */}
              <div>

                <div className="flex items-center justify-between">

                  <span className="font-['Poppins'] text-sm font-medium tracking-widest text-[#b45d72]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f8edeb] text-[#a75b70] transition-all duration-300 group-hover:bg-[#984e60] group-hover:text-white">
                    <Heart size={19} />
                  </div>

                </div>

                {/* Card Content */}
                <div className="mt-7">

                  <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#49343a]">
                    {service.title}
                  </h2>

                  <p className="mt-3 font-['Poppins'] text-sm leading-7 text-[#766269]">
                    {service.content}
                  </p>

                </div>

              </div>

              {/* Card Bottom */}
              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#f0e4e2] pt-5">

                <div>
                  <span className="block font-['Poppins'] text-xs text-[#987f85]">
                    Starting at
                  </span>

                  <div className="mt-1 font-['Playfair_Display'] text-2xl font-semibold text-[#984e60]">
                    <span className="mr-1 text-lg">₹</span>
                    {service.price}
                  </div>
                </div>

                <NavLink
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#984e60] px-5 py-3 font-['Poppins'] text-xs font-medium text-white transition-all duration-300 hover:bg-[#7f3f50]"
                >
                  <span>Book Now</span>
                  <ArrowRight size={17} />
                </NavLink>

              </div>

            </article>
          ))}

        </div>

        {/* See More */}
        {services.length > 6 && (
          <div className="mt-12 flex justify-center">

            <NavLink
              to="/services"
              className="group inline-flex items-center gap-3 rounded-md border border-[#984e60] px-8 py-4 font-['Poppins'] text-sm font-medium text-[#984e60] transition-all duration-300 hover:bg-[#984e60] hover:text-white"
            >
              See More Services

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </NavLink>

          </div>
        )}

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

export default HomeServices;
