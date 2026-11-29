
import React, { useState } from "react";
import styles from "./GetService.module.css";
import services from "../../Data/services.json";
import {
  CalendarDays,
  Sparkles,
  ArrowRight,
  Heart,
  Clock,
} from "lucide-react";

function GetService() {
  const [formData, setFormData] = useState({
    dateAndTime: "",
    selectService: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const getLocalDateTime = () => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.selectService || !formData.dateAndTime) {
      setMessageType("error");
      setMessage("Please select a service and appointment date.");
      return;
    }

    if (new Date(formData.dateAndTime) < new Date()) {
      setMessageType("error");
      setMessage("Please select a future appointment date.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "https://salon-backend-p263.onrender.com/getService",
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

      setMessageType("success");
      setMessage("Your appointment request has been submitted!");

      setFormData({
        dateAndTime: "",
        selectService: "",
      });
    } catch (error) {
      setMessageType("error");
      setMessage("Unable to submit your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.maincontainer}>
      <section className={styles.bookingSection}>
        {/* Page Intro */}
        <div className={styles.pageIntro}>
          <span className={styles.eyebrow}>
            <Sparkles size={15} />
            SANGEETA NEGI MAKEOVER STUDIO
          </span>

          <h1>
            Let's make you <span>beautiful.</span>
          </h1>

          <p>
            Book your beauty experience with us.
            Choose a service and your preferred time.
          </p>
        </div>

        {/* Booking Layout */}
        <div className={styles.bookingLayout}>
          {/* Form */}
          <div className={styles.formPanel}>
            <div className={styles.formHeader}>
              <div className={styles.headerIcon}>
                <CalendarDays size={23} />
              </div>

              <div>
                <h2>Book Your Appointment</h2>
                <p>Fill in your appointment details</p>
              </div>
            </div>

            <form
              className={styles.form}
              onSubmit={handleSubmit}
            >
              {/* Service */}
              <div className={styles.formGroup}>
                <label htmlFor="selectService">
                  Beauty Service
                </label>

                <select
                  id="selectService"
                  name="selectService"
                  value={formData.selectService}
                  onChange={handleChange}
                  className={styles.input}
                  required
                >
                  <option value="" disabled>
                    Select a service
                  </option>

                  {services.map((option) => (
                    <option
                      key={option.id}
                      value={option.title}
                    >
                      {option.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className={styles.formGroup}>
                <label htmlFor="dateAndTime">
                  Date & Time
                </label>

                <input
                  id="dateAndTime"
                  name="dateAndTime"
                  type="datetime-local"
                  value={formData.dateAndTime}
                  min={getLocalDateTime()}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />

                <span className={styles.helperText}>
                  Choose the date and time you'd prefer.
                </span>
              </div>

              {/* Feedback */}
              {message && (
                <div
                  className={`${styles.message} ${
                    messageType === "success"
                      ? styles.success
                      : styles.error
                  }`}
                  role="status"
                >
                  {message}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className={styles.submit}
                disabled={loading}
              >
                <span>
                  {loading
                    ? "Sending Request..."
                    : "Request an Appointment"}
                </span>

                {!loading && <ArrowRight size={19} />}
              </button>

              <p className={styles.note}>
                <Heart size={14} />
                Appointment requests are subject to confirmation.
              </p>
            </form>
          </div>

          {/* Visual Side Panel */}
          <aside className={styles.visualPanel}>
            <div className={styles.visualContent}>
              <div className={styles.visualTop}>
                <span className={styles.visualTag}>
                  <Sparkles size={14} />
                  BEAUTY • ELEGANCE • YOU
                </span>
              </div>

              <div className={styles.visualCenter}>
                <span className={styles.decorativeLine}></span>

                <h2>
                  Your beauty.
                  <br />
                  Your moment.
                </h2>

                <p>
                  Step into a world of beauty,
                  confidence and elegance.
                </p>

                <span className={styles.decorativeLine}></span>
              </div>

              <div className={styles.visualBottom}>
                <div className={styles.visualBottomItem}>
                  <Heart size={18} />
                  <span>Made with love</span>
                </div>

                <div className={styles.visualBottomItem}>
                  <Clock size={18} />
                  <span>By appointment</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default GetService;
