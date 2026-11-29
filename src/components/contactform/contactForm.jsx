
import React, { useState } from "react";
import styles from "./contactform.module.css";
import {
  Send,
  Sparkles,
  Heart,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFeedback("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFeedback("");
    setLoading(true);

    try {
      const res = await fetch(
        "https://salon-backend-p263.onrender.com/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setFeedbackType("success");
      setFeedback("Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        number: "",
        message: "",
      });
    } catch (error) {
      setFeedbackType("error");
      setFeedback(
        "Something went wrong. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.mainContainer}>
      <section className={styles.contactSection}>
        {/* Heading */}
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            <Sparkles size={15} />
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>
            Let's <span>Connect</span>
          </h1>

          <p>
            Have a question or want to book a beauty
            experience? Send us a message and we will
            get back to you.
          </p>
        </div>

        {/* Main Layout */}
        <div className={styles.contactLayout}>
          {/* Contact Form */}
          <div className={styles.formPanel}>
            <div className={styles.formHeader}>
              <h2>Send Us a Message</h2>
              <p>Fill out the form below to get in touch.</p>
            </div>

            <form
              className={styles.form}
              onSubmit={handleSubmit}
            >
              {/* Name */}
              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Email */}
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Phone */}
              <div className={styles.formGroup}>
                <label htmlFor="number">Phone Number</label>

                <input
                  id="number"
                  type="tel"
                  name="number"
                  placeholder="Enter your phone number"
                  value={formData.number}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={15}
                  required
                />
              </div>

              {/* Message */}
              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>

              {/* Feedback */}
              {feedback && (
                <div
                  className={`${styles.feedback} ${
                    feedbackType === "success"
                      ? styles.success
                      : styles.error
                  }`}
                  role="status"
                >
                  {feedback}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className={styles.button}
                disabled={loading}
              >
                <span>
                  {loading ? "Sending Message..." : "Send Message"}
                </span>

                {!loading && <Send size={18} />}
              </button>

              <p className={styles.formNote}>
                <Heart size={14} />
                We look forward to hearing from you.
              </p>
            </form>
          </div>

          {/* Visual Side */}
          <aside className={styles.visualPanel}>
            <div className={styles.visualOverlay}>
              <div className={styles.visualTop}>
                <span className={styles.visualTag}>
                  <Sparkles size={14} />
                  BEAUTY • ELEGANCE • YOU
                </span>
              </div>

              <div className={styles.visualContent}>
                <h2>
                  Your beauty journey
                  <span> starts here.</span>
                </h2>

                <p>
                  We are here to help you feel confident,
                  beautiful and special.
                </p>
              </div>

              <div className={styles.contactDetails}>
                <div className={styles.detail}>
                  <div className={styles.detailIcon}>
                    <Mail size={18} />
                  </div>

                  <div>
                    <span>EMAIL</span>
                    <p>Contact us through our message form</p>
                  </div>
                </div>

                <div className={styles.detail}>
                  <div className={styles.detailIcon}>
                    <Phone size={18} />
                  </div>

                  <div>
                    <span>PHONE</span>
                    <p>Get in touch for beauty enquiries</p>
                  </div>
                </div>

                <div className={styles.detail}>
                  <div className={styles.detailIcon}>
                    <MapPin size={18} />
                  </div>

                  <div>
                    <span>STUDIO</span>
                    <p>Sangeeta Negi Makeover Studio</p>
                  </div>
                </div>
              </div>

              <div className={styles.visualFooter}>
                <Heart size={16} />
                <span>Made with love & beauty</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default ContactForm;
