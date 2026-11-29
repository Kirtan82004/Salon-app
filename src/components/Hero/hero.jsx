
import React from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import styles from "./hero.module.css";

function Hero() {
  return (
    <main className={styles.mainContainer}>
      <section className={styles.heroContainer} id="hero">

        {/* Left content */}
        <div className={styles.content}>
          <span className={styles.welcome}>
            <Sparkles size={16} />
            Beauty · Elegance · Confidence
          </span>

          <h1>
            Discover Your
            <span className={styles.highlight}> Beautiful Self</span>
          </h1>

          <p className={styles.description}>
            Welcome to Sangeeta Negi Makeover Studio, where beauty,
            elegance and confidence come together. Let us create a look
            that makes every moment unforgettable.
          </p>

          <p className={styles.tagline}>
            Your ultimate destination for beauty and relaxation.
          </p>

          <div className={styles.actions}>
            <NavLink to="/getservice" className={styles.button}>
              Book Your Appointment
              <ArrowRight size={18} />
            </NavLink>

            <NavLink to="/services" className={styles.secondaryButton}>
              Explore Services
            </NavLink>
          </div>

          <div className={styles.bottomText}>
            <span>Makeup</span>
            <span className={styles.dot}>✦</span>
            <span>Hair Styling</span>
            <span className={styles.dot}>✦</span>
            <span>Beauty</span>
          </div>
        </div>

        {/* Right visual */}
        <div className={styles.imageContainer}>
          <div className={styles.imageFrame}>
            <img
              className={styles.logoImage}
              src="/Sangeeta.png"
              alt="Sangeeta Negi Makeover Studio"
            />
          </div>

          <div className={styles.floatingText}>
            <span>Beauty</span>
            <strong>Starts with you.</strong>
          </div>
        </div>

      </section>
    </main>
  );
}

export default Hero;
