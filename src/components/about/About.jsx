
import React from "react";
import styles from "./about.module.css";
import {
  Sparkles,
  Heart,
  Award,
  ArrowRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";

function About() {
  return (
    <main className={styles.mainContainer}>
      <section className={styles.aboutSection}>
        {/* Image Side */}
        <div className={styles.aboutImage}>
          <img
            src="/bridal-editorial.jpg"
            alt="Sangeeta Negi Makeover Studio"
          />

          <div className={styles.imageBadge}>
            <Sparkles size={18} />
            <span>Beauty & Elegance</span>
          </div>
        </div>

        {/* Content Side */}
        <div className={styles.aboutText}>
          <span className={styles.eyebrow}>
            <Sparkles size={15} />
            ABOUT OUR STUDIO
          </span>

          <h1>
            Beauty is our passion,
            <span> confidence is our goal.</span>
          </h1>

          <p className={styles.description}>
            At <strong>Sangeeta Negi Makeover Studio</strong>,
            we believe in bringing out the best in you.
            Our team is dedicated to creating beautiful
            experiences and enhancing your natural beauty
            through personalized beauty services.
          </p>

          <p className={styles.description}>
            With a passion for beauty and an eye for detail,
            we focus on making every client feel confident,
            comfortable and beautiful. Our mission is to
            make every beauty experience memorable.
          </p>

          {/* Highlights */}
          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <div className={styles.highlightIcon}>
                <Heart size={20} />
              </div>

              <div>
                <h3>Personalized Care</h3>
                <p>Beauty experiences tailored to you.</p>
              </div>
            </div>

            <div className={styles.highlight}>
              <div className={styles.highlightIcon}>
                <Award size={20} />
              </div>

              <div>
                <h3>Attention to Detail</h3>
                <p>Every look crafted with care.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <NavLink to="/getservice" className={styles.button}>
            <span>Book Your Appointment</span>
            <ArrowRight size={18} />
          </NavLink>

          <div className={styles.signature}>
            <span>Beauty. Confidence. You.</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
