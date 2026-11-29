
import React from "react";
import { NavLink } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import styles from "./footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>

        {/* Brand */}
        <NavLink to="/" className={styles.logoContainer}>
          <div className={styles.brand}>
            <span className={styles.brandName}>Sangeeta Negi</span>
            <span className={styles.brandSubtitle}>
              MAKEOVER STUDIO
            </span>
          </div>
        </NavLink>

        {/* Navigation */}
        <nav className={styles.navigation} aria-label="Footer navigation">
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
                isActive ? styles.active : ""
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} Sangeeta Negi Makeover Studio.
          All rights reserved.
        </p>

        <a href="#hero" className={styles.backToTop}>
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
