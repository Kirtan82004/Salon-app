import React, { useState } from "react";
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

  const inputClass =
    "w-full rounded-xl border border-[#eadede] bg-[#fffaf8] px-4 py-[15px] font-['Poppins'] text-[13px] text-[#49343a] outline-none transition-all duration-300 focus:border-[#b45d72] focus:ring-[3px] focus:ring-[#b45d72]/10";

  const labelClass =
    "font-['Poppins'] text-[13px] font-semibold text-[#49343a]";

  return (
    <main className="min-h-screen w-full bg-[#fffaf8] text-[#49343a]">

      <section className="mx-auto w-full max-w-[1250px] px-4 py-[55px] sm:px-[22px] sm:py-[70px] lg:px-[25px] lg:py-20">

        {/* PAGE INTRO */}
        <div className="mx-auto mb-[35px] max-w-[700px] text-center sm:mb-[50px]">

          <span className="mb-[18px] inline-flex items-center gap-2 font-['Poppins'] text-[9px] font-semibold tracking-[1.5px] text-[#984e60] sm:text-[11px] sm:tracking-[2px]">
            <Sparkles size={15} />
            SANGEETA NEGI MAKEOVER STUDIO
          </span>

          <h1 className="m-0 font-['Playfair_Display'] text-[40px] font-medium leading-[1.2] text-[#49343a] sm:text-[50px] lg:text-[60px]">
            Let's make you{" "}
            <span className="italic text-[#984e60]">
              beautiful.
            </span>
          </h1>

          <p className="mx-auto mt-[18px] max-w-[540px] font-['Poppins'] text-xs leading-[1.9] text-[#85747a] sm:text-sm">
            Book your beauty experience with us.
            Choose a service and your preferred time.
          </p>
        </div>

        {/* BOOKING LAYOUT */}
        <div className="grid grid-cols-1 items-stretch gap-[18px] sm:gap-[25px] lg:grid-cols-[1.1fr_0.9fr]">

          {/* FORM PANEL */}
          <div className="w-full rounded-2xl border border-[#f0e4e4] bg-white px-5 py-[25px] shadow-[0_12px_40px_rgba(73,52,58,0.05)] sm:rounded-[20px] sm:p-10">

            {/* FORM HEADER */}
            <div className="mb-[30px] flex items-center gap-4">

              <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[14px] bg-[#f6e9e7] text-[#984e60]">
                <CalendarDays size={23} />
              </div>

              <div>
                <h2 className="m-0 mb-1 font-['Playfair_Display'] text-[25px] font-medium text-[#49343a] sm:text-[30px]">
                  Book Your Appointment
                </h2>

                <p className="m-0 font-['Poppins'] text-[11px] leading-[1.8] text-[#97858b] sm:text-xs">
                  Fill in your appointment details
                </p>
              </div>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-[19px] sm:gap-[22px]"
            >

              {/* SERVICE */}
              <div className="flex flex-col gap-[10px]">

                <label htmlFor="selectService" className={labelClass}>
                  Beauty Service
                </label>

                <select
                  id="selectService"
                  name="selectService"
                  value={formData.selectService}
                  onChange={handleChange}
                  className={`${inputClass} min-h-[53px] cursor-pointer`}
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

              {/* DATE & TIME */}
              <div className="flex flex-col gap-[10px]">

                <label htmlFor="dateAndTime" className={labelClass}>
                  Date & Time
                </label>

                <input
                  id="dateAndTime"
                  name="dateAndTime"
                  type="datetime-local"
                  value={formData.dateAndTime}
                  min={getLocalDateTime()}
                  onChange={handleChange}
                  className={`${inputClass} min-h-[53px]`}
                  required
                />

                <span className="font-['Poppins'] text-[11px] leading-[1.7] text-[#99888d]">
                  Choose the date and time you'd prefer.
                </span>
              </div>

              {/* FEEDBACK */}
              {message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-[10px] border px-[15px] py-[13px] font-['Poppins'] text-[13px] leading-[1.7] ${
                    messageType === "success"
                      ? "border-[#d5ebd9] bg-[#eef8f0] text-[#356b4b]"
                      : "border-[#f1d5d9] bg-[#fff0f1] text-[#a03e4d]"
                  }`}
                >
                  {message}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="group flex min-h-[53px] w-full items-center justify-between gap-[15px] rounded-[11px] border-0 bg-[#984e60] px-5 py-[15px] font-['Poppins'] text-xs font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7f3e50] disabled:cursor-not-allowed disabled:opacity-70 sm:min-h-[55px] sm:text-[13px]"
              >
                <span>
                  {loading
                    ? "Sending Request..."
                    : "Request an Appointment"}
                </span>

                {!loading && (
                  <ArrowRight
                    size={19}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}
              </button>

              {/* NOTE */}
              <p className="m-0 flex items-center justify-center gap-2 text-center font-['Poppins'] text-[11px] leading-[1.7] text-[#99888d]">
                <Heart size={14} className="shrink-0 text-[#b45d72]" />
                Appointment requests are subject to confirmation.
              </p>
            </form>
          </div>

          {/* VISUAL PANEL */}
          <aside className="relative min-h-[480px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#d9b9b9] via-[#c795a0] to-[#984e60] sm:min-h-[500px] lg:min-h-[650px] lg:rounded-[20px]">

            {/* DECORATIVE CIRCLES */}
            <div className="pointer-events-none absolute -top-[120px] -right-[130px] h-[350px] w-[350px] rounded-full border border-white/25" />

            <div className="pointer-events-none absolute -bottom-[100px] -left-[100px] h-[300px] w-[300px] rounded-full border border-white/20" />

            {/* VISUAL CONTENT */}
            <div className="relative z-[1] flex min-h-[480px] flex-col justify-between p-[25px] text-white sm:min-h-[500px] sm:p-[35px] lg:min-h-[650px]">

              {/* TOP */}
              <div className="relative z-[2]">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/35 px-[13px] py-[10px] font-['Poppins'] text-[9px] tracking-[1px] text-white sm:text-[10px] sm:tracking-[1.5px]">
                  <Sparkles size={14} />
                  BEAUTY • ELEGANCE • YOU
                </span>
              </div>

              {/* CENTER */}
              <div className="relative z-[2] my-10 text-center sm:my-[45px]">

                <span className="mx-auto mb-7 block h-px w-16 bg-white/60" />

                <h2 className="m-0 font-['Playfair_Display'] text-[38px] font-normal leading-[1.3] text-white sm:text-[43px] lg:text-[48px]">
                  Your beauty.
                  <br />
                  Your moment.
                </h2>

                <p className="mx-auto mt-[18px] mb-0 max-w-[350px] font-['Poppins'] text-xs leading-[1.9] text-white/90 sm:text-[13px]">
                  Step into a world of beauty,
                  confidence and elegance.
                </p>

                <span className="mx-auto mt-7 block h-px w-16 bg-white/60" />
              </div>

              {/* BOTTOM */}
              <div className="relative z-[2] flex flex-col justify-between gap-5 border-t border-white/30 pt-[22px] sm:flex-row sm:items-center">

                <div className="flex items-center gap-2 font-['Poppins'] text-[11px] text-white">
                  <Heart size={18} />
                  <span>Made with love</span>
                </div>

                <div className="flex items-center gap-2 font-['Poppins'] text-[11px] text-white">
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