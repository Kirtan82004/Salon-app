
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import styles from "./navbar.module.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.container}>
          {/* Brand */}
          <NavLink
            to="/"
            className={styles.logoContainer}
            onClick={() => setMenuOpen(false)}
          >
            <div className={styles.brand}>
              <p className={styles.brandName}>Sangeeta Negi</p>
              <p className={styles.brandSubtitle}>
                MAKEOVER STUDIO
              </p>
            </div>
          </NavLink>

          {/* Desktop & Mobile navigation */}
          <div className={styles.options}>
            <ul className={`${styles.option} ${menuOpen ? styles.menuOpen : ""}`}>
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      isActive ? styles.active : ""
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Mobile menu button */}
            <button
              className={styles.menuBtn}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
