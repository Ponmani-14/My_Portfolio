import React, { useState, useEffect } from "react";
import { FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";

const Home = () => {
  const images = ["/assets/profile.jpg", "/assets/profile2.jpg"];
  const [currentImage, setCurrentImage] = useState(0);

  // Change image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); // 5 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-between w-full min-h-screen px-6 pt-20 overflow-hidden text-white bg-transparent md:flex-row md:px-20"
    >
      {/* LEFT SIDE CONTENT */}
      <div className="z-20 max-w-xl text-center md:text-left">
        <h1 className="text-4xl font-extrabold leading-tight tracking-wide md:text-6xl">
          I’m <span className="font-extrabold animate-multicolor">Ponmani</span>
        </h1>

        <p className="mt-2 text-xl text-gray-300 md:text-2xl">
          Software Developer | Full Stack Developer
        </p>

        <p className="mt-5 text-xl leading-relaxed text-gray-300 md:text-2xl">
          I’m passionate about full-stack development and creating modern,
          interactive web applications.
        </p>

        <a
          href="#projects"
          className="inline-block px-8 py-3 mt-8 font-semibold text-white transition bg-purple-500 rounded-full shadow-lg hover:bg-purple-400"
        >
          View My Work
        </a>

        {/* SOCIAL ICONS */}
        <div className="flex items-center justify-center gap-4 mt-8 md:justify-start">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            className="p-3 text-xl text-purple-400 transition border border-purple-400 rounded-full hover:bg-purple-400 hover:text-white"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            className="p-3 text-xl text-purple-400 transition border border-purple-400 rounded-full hover:bg-purple-400 hover:text-white"
          >
            <FaGithub />
          </a>

          <a
            href="mailto:yourmail@gmail.com"
            className="p-3 text-xl text-purple-400 transition border border-purple-400 rounded-full hover:bg-purple-400 hover:text-white"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="w-full max-w-[300px] md:max-w-[500px] mt-10 md:mt-0 drop-shadow-xl transition-all duration-1000">
        <img
          src={images[currentImage]}
          alt="Profile"
          className="object-contain w-full transition-opacity duration-1000"
        />
      </div>
    </section>
  );
};

export default Home;
