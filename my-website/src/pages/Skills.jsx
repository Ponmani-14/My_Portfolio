import React from "react";
import FloatingSkills from "./FloatingSkills";

const Skills = () => {
  const skills = [
    { name: "HTML and CSS", level: 95 },
    { name: "JavaScript", level: 80 },
    { name: "ReactJS", level: 80 },
    { name: "Python", level: 90 },
    { name: "Java", level: 85 },
    { name: "MySQL", level: 80 },
  ];

  // DEMO certificate download links
  const certificates = [
    {
      name: "NPTEL – The Joy of Computing Using Python (2024)",
      file: "/demo/nptel-python.pdf",
    },
    {
      name: "Python Programming – Besant Technologies (2024)",
      file: "/demo/python-certificate.pdf",
    },
    {
      name: "Diploma in Computer Applications – DCA (2020)",
      file: "/demo/dca.pdf",
    },
    {
      name: "Typewriting English – Junior & Senior",
      file: "/demo/english-typewriting.pdf",
    },
    {
      name: "Typewriting Tamil – Junior Grade",
      file: "/demo/tamil-typewriting.pdf",
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-b from-[#0f0c29] to-[#0f0c29] 
      text-white flex flex-col justify-start items-center mt-24 pb-20 px-6 md:px-20"
    >
      {/* -------------------- SKILLS TITLE -------------------- */}
      <h2 className="mb-4 text-4xl font-bold text-cyan-400">My Skills</h2>

      <p className="max-w-3xl mb-10 text-lg text-center text-gray-300">
        These skills help me create real-world applications with clean design,
        strong performance, and smooth user experience.
      </p>

      {/* -------------------- PROGRESS BARS -------------------- */}
      <div className="grid w-full max-w-5xl grid-cols-1 gap-10 md:grid-cols-2">
        {skills.map((skill, index) => (
          <div key={index} className="w-full">
            <div className="flex justify-between mb-2">
              <span className="text-lg font-semibold">{skill.name}</span>
              <span className="font-semibold">{skill.level}%</span>
            </div>

            <div className="w-full h-4 overflow-hidden bg-gray-700/60 rounded-xl">
              <div
                className="h-4 transition-all duration-1000 ease-out bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Skills component */}
      <FloatingSkills />

      {/* -------------------- CERTIFICATES SECTION -------------------- */}
      <h2 className="mt-20 mb-8 text-3xl font-bold text-cyan-400">
        Certificates
      </h2>

      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="relative p-5 bg-[#1a1a2e] border border-cyan-500/20 rounded-xl shadow-md 
            hover:scale-105 transition flex items-center gap-3"
          >
            {/* Certificate Icon */}
            <div className="text-3xl text-cyan-400">📜</div>

            {/* Certificate Name */}
            <div className="font-semibold text-gray-200">{cert.name}</div>

            {/* Download Icon */}
            <a
              href={cert.file}
              download
              className="absolute text-xl transition top-3 right-3 text-cyan-400 hover:text-cyan-300"
              title="Download Certificate"
            >
              ⬇️
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
