import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          alert("Your message has been sent successfully!");
        },
        (error) => {
          alert("Failed to send message. Try again.");
        }
      );

    e.target.reset();
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0f0c29] text-gray-300 flex flex-col items-center  px-6 py-20"
    >
      <h2 className="mb-4 text-4xl font-bold text-cyan-400">Let’s Discuss Your Project</h2>

      <p className="max-w-xl mb-16 text-center text-gray-400">
        I’m a fresher actively looking for job opportunities and freelance work.
        If you have a project or role you believe I’d be a good fit for, feel free to reach out anytime!
      </p>

      <div className="grid w-full max-w-6xl grid-cols-1 gap-16 md:grid-cols-2">

        {/* LEFT SIDE — Icons same as before */}
        <div className="space-y-10">
          <div className="flex items-start gap-4">
            <div className="p-4 text-2xl text-purple-400 bg-purple-500/20 rounded-xl">
              <FaMapMarkerAlt />
            </div>
            <div>
              <p className="text-sm text-gray-400">Address:</p>
              <p className="text-lg font-semibold">Tamil Nadu, India</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-4 text-2xl text-purple-400 bg-purple-500/20 rounded-xl">
              <FaEnvelope />
            </div>
            <div>
              <p className="text-sm text-gray-400">My Email:</p>
              <p className="text-lg font-semibold">pon948826@gmai.com.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-4 text-2xl text-purple-400 bg-purple-500/20 rounded-xl">
              <FaPhoneAlt />
            </div>
            <div>
              <p className="text-sm text-gray-400">Call Me Now:</p>
              <p className="text-lg font-semibold">+91 7092154638</p>
            </div>
          </div>

          <div className="flex items-center gap-6 pt-4 text-2xl">
            <a href="https://linkedin.com" target="_blank" className="text-purple-400 transition hover:text-white">
              <FaLinkedinIn />
            </a>
            <a href="https://github.com" target="_blank" className="text-purple-400 transition hover:text-white">
              <FaGithub />
            </a>
            <a href="https://instagram.com" target="_blank" className="text-purple-400 transition hover:text-white">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE — EmailJS Form */}
        <form ref={form} onSubmit={sendEmail} className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Name*"
            required
            className="w-full p-3 bg-[#1a1a2e] border border-cyan-500/40 rounded-lg focus:outline-none focus:border-cyan-400 transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Email*"
            required
            className="w-full p-3 bg-[#1a1a2e] border border-cyan-500/40 rounded-lg focus:outline-none focus:border-cyan-400 transition"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject*"
            required
            className="w-full p-3 bg-[#1a1a2e] border border-cyan-500/40 rounded-lg focus:outline-none focus:border-cyan-400 transition"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Message*"
            required
            className="w-full p-3 bg-[#1a1a2e] border border-cyan-500/40 rounded-lg focus:outline-none focus:border-cyan-400 transition"
          ></textarea>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-6 py-3 font-semibold text-black transition rounded-lg shadow-lg bg-cyan-500 hover:bg-cyan-400"
          >
            Send Message <span className="text-xl">➤</span>
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;
