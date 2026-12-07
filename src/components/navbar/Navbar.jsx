
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#ead2d0] bg-[#fffaf8]/95 shadow-sm backdrop-blur-md">

      <nav className="mx-auto max-w-[1350px] px-5 md:px-[5%]">

        <div className="flex h-[80px] items-center justify-between">

          {/* Brand */}
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="no-underline"
          >
            <div className="flex flex-col">

              <p className="m-0 font-['Playfair_Display'] text-[25px] font-semibold tracking-wide text-[#49343a]">
                Sangeeta Negi
              </p>

              <p className="mt-1 text-[10px] font-medium tracking-[3px] text-[#b45d72]">
                MAKEOVER STUDIO
              </p>

            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-9 md:flex">

            {navItems.map((item) => (
              <li key={item.path}>

                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `relative py-2 font-['Poppins'] text-sm font-medium no-underline transition-colors duration-300
                    after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#984e60] after:transition-transform after:duration-300
                    hover:text-[#984e60] hover:after:scale-x-100
                    ${
                      isActive
                        ? "text-[#984e60] after:scale-x-100"
                        : "text-[#766269]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>

              </li>
            ))}

          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#ead2d0] bg-white text-[#984e60] transition-colors hover:bg-[#f6e9e7] md:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        <div
          className={`grid overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0">

            <ul className="flex flex-col gap-1 border-t border-[#ead2d0] py-4">

              {navItems.map((item) => (
                <li key={item.path}>

                  <NavLink
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-md px-4 py-3 font-['Poppins'] text-sm font-medium no-underline transition-colors duration-200 ${
                        isActive
                          ? "bg-[#f6e9e7] text-[#984e60]"
                          : "text-[#766269] hover:bg-[#f6e9e7] hover:text-[#984e60]"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>

                </li>
              ))}

            </ul>

          </div>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
