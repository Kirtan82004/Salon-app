
import React from "react";
import styles from "./service.module.css";
import services from "../../Data/services.json";
import { Sparkles, ArrowRight, Heart } from "lucide-react";
import { NavLink } from "react-router-dom";

function Services() {
  return (
    <main className={styles.mainContainer}>
      <section className={styles.servicesSection}>
        {/* Heading */}
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            <Sparkles size={15} />
            BEAUTY & ELEGANCE
          </span>

          <h1>
            Our <span>Services</span>
          </h1>

          <p>
            Discover beauty services designed to enhance
            your natural beauty and make every moment special.
          </p>
        </div>

        {/* Service Cards */}
        <div className={styles.container}>
          {services.map((service, index) => (
            <article
              key={service.id ?? index}
              className={styles.serviceCard}
            >
              <div className={styles.cardTop}>
                <span className={styles.serviceNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className={styles.icon}>
                  <Heart size={19} />
                </div>
              </div>

              <div className={styles.cardContent}>
                <h2>{service.title}</h2>

                <p>{service.content}</p>
              </div>

              <div className={styles.cardBottom}>
                <div className={styles.priceWrapper}>
                  <span className={styles.priceLabel}>
                    Starting at
                  </span>

                  <div className={styles.price}>
                    <span className={styles.currency}>₹</span>
                    {service.price}
                  </div>
                </div>

                <NavLink
                  to="/contact"
                  className={styles.button}
                >
                  <span>Book Now</span>
                  <ArrowRight size={17} />
                </NavLink>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={styles.bottomCTA}>
          <p>
            Ready for your beauty transformation?
          </p>

          <NavLink to="/contact" className={styles.ctaLink}>
            Book your appointment
            <ArrowRight size={17} />
          </NavLink>
        </div>
      </section>
    </main>
  );
}

export default Services;
