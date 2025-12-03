import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

const FullPage = ({ scrollTo }) => {
  useEffect(() => {
    if (scrollTo) {
      const element = document.getElementById(scrollTo);
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [scrollTo]);

  const sectionClass = "flex flex-col items-center justify-start px-6 py-20 md:px-20";

  return (
    <>
      <Navbar />

      <section id="home" className="flex flex-col items-center justify-start min-h-screen px-6 py-10 pt-5 md:px-20">
        <Home />
      </section>

      <section id="about" className="flex flex-col items-center justify-start px-6 py-20 pb-32 md:px-20"
>
        <About />
      </section>

      <section id="skills" className={sectionClass}>
        <Skills />
      </section>

      <section id="projects" className={sectionClass}>
        <Projects />
      </section>

      <section id="contact"   className="flex flex-col items-center justify-start px-6 pt-12 pb-20 md:px-20"
>
        <Contact />
      </section>

      <Footer />
    </>
  );
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<FullPage />} />
      <Route path="/about" element={<FullPage scrollTo="about" />} />
      <Route path="/skills" element={<FullPage scrollTo="skills" />} />
      <Route path="/projects" element={<FullPage scrollTo="projects" />} />
      <Route path="/contact" element={<FullPage scrollTo="contact" />} />
    </Routes>
  );
};

export default App;
