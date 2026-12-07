
import React from "react";
import { NavLink } from "react-router-dom";
import { ArrowUp, Sparkles } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full border-t border-[#ead2d0] bg-[#fffaf8]">

      <div className="mx-auto max-w-[1250px] px-5 py-12 md:px-[5%] md:py-14">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Brand */}
          <NavLink
            to="/"
            className="no-underline"
          >
            <div className="flex flex-col items-center md:items-start">

              <span className="font-['Playfair_Display'] text-[26px] font-semibold tracking-wide text-[#49343a]">
                Sangeeta Negi
              </span>

              <span className="mt-1 font-['Poppins'] text-[10px] font-medium tracking-[3px] text-[#b45d72]">
                MAKEOVER STUDIO
              </span>

            </div>
          </NavLink>

          {/* Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4"
          >

            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Services", path: "/services" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `font-['Poppins'] text-sm font-medium no-underline transition-colors duration-300 hover:text-[#984e60] ${
                    isActive
                      ? "text-[#984e60]"
                      : "text-[#766269]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </nav>

        </div>

        {/* Divider */}
        <div className="my-9 h-px w-full bg-[#ead2d0]" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">

          <p className="m-0 font-['Poppins'] text-xs leading-6 text-[#8a7279]">
            © {new Date().getFullYear()} Sangeeta Negi Makeover Studio.
            All rights reserved.
          </p>

          {/* Back to Top */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="group inline-flex items-center gap-2 font-['Poppins'] text-xs font-medium text-[#984e60] no-underline transition-colors duration-300 hover:text-[#7f3f50]"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d8aeb6] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#984e60] group-hover:text-white">
              <ArrowUp size={15} />
            </span>
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
