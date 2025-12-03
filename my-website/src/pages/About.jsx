import React, { useState } from "react";
import {
  FaPaintBrush,
  FaLaptopCode,
  FaServer,
  FaMobileAlt,
  FaGlobeAmericas,
  FaCode
} from "react-icons/fa";

const About = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="px-6 py-20 text-gray-300 bg-[#1b1b2f] md:px-20 lg:px-32">

      {/* ----------------------- MAIN ABOUT ----------------------- */}
      <section id="about" className="mb-10 text-center">
        <h2 className="mb-4 text-4xl font-bold text-cyan-400">
          About Me
        </h2>

        <p className="max-w-3xl mx-auto leading-relaxed">
          I’m <span className="text-cyan-400">Ponmani</span>, a passionate
          Software Developer focused on building dynamic, responsive, and
          user-friendly web applications using modern technologies.
          I love solving problems and continuously improving my skills
          in Reactjs,Python , and full-stack development.
        </p>

      

        {/* BUTTON */}
        <button
          onClick={() => setShowMore(!showMore)}
          className="px-6 py-2 mt-8 font-semibold transition bg-indigo-500 rounded-lg hover:bg-cyan-900"
        >
          {showMore ? "View Less" : "View More"}
        </button>
      </section>

      {/* ----------------------- HIDDEN FULL DETAILS ----------------------- */}
      {showMore && (
        <div className="mt-10 animate-fadeIn">

          {/* ---------------------- ABOUT US DESIGN ---------------------- */}
          <section className="mb-24">
            <p className="tracking-[4px] text-sm text-purple-400">ABOUT US</p>
            <h2 className="mt-2 mb-6 text-3xl font-bold text-cyan-400 md:text-4xl">WHO AM I?</h2>

            <p className="mb-3 leading-relaxed text-gray-300">
              <strong>Hi, I’m Ponmani</strong>. I’m a full-stack developer who enjoys building 
              web applications with clean interfaces and solid backends.
            </p>
            <p className="mb-3 leading-relaxed text-gray-300">
              I like learning new technologies and turning ideas into real projects. 
              I’m also excited to take on opportunities where I can grow and contribute.
            </p>

            {/* Skills */}
            <div className="grid grid-cols-1 gap-6 mt-10 sm:grid-cols-2 md:grid-cols-4">
              <SkillCard icon={<FaPaintBrush size={35} />} title="Graphic Design" color="blue" />
              <SkillCard icon={<FaLaptopCode size={35} />} title="Web Design" color="pink" />
              <SkillCard icon={<FaServer size={35} />} title="Software" color="yellow" />
              <SkillCard icon={<FaMobileAlt size={35} />} title="Application" color="green" />
            </div>
          </section>

          {/* ---------------------- EDUCATION ---------------------- */}
          <section className="mb-24">
            <h2 className="mb-16 text-3xl font-bold text-center text-cyan-400 md:text-4xl">EDUCATION</h2>

            <div className="relative ml-6 border-l border-gray-500">
              {educationData.map((item, index) => (
                <div key={index} className="relative mb-12 ml-6">
                  <div className="absolute -left-6 top-1.5 w-3 h-3 bg-cyan-500 rounded-full"></div>

                  <p className="font-medium text-gray-400">{item.year}</p>
                  <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                  <p className="mt-1 font-semibold text-gray-300">{item.university}</p>
                  <p className="text-sm text-gray-400">{item.location}</p>

                  <p className="max-w-xl mt-2 text-sm leading-relaxed text-gray-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ---------------------- EXPERIENCE ---------------------- */}
          <section>
            <h2 className="mb-16 text-3xl font-bold text-center text-cyan-400 md:text-4xl">
              EXPERIENCE
            </h2>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {experienceData.map((exp, index) => (
                <div
                  key={index}
                  className="p-8 transition-all duration-300 border shadow-sm rounded-xl hover:shadow-lg bg-[#22223b] border-gray-600"
                >
                  <div className="flex items-center gap-3 mb-3 text-xl font-bold text-white">
                    {exp.icon} {exp.title}
                  </div>

                  <p className="mb-6 leading-relaxed text-gray-400">
                    {exp.description}
                  </p>

                  <p className="font-semibold text-cyan-400">{exp.duration}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      )}
    </div>
  );
};

export default About;

/* ------------------ SMALL COMPONENTS ------------------ */
const SkillCard = ({ icon, title, color }) => {
  const borderColor = {
    blue: "border-blue-400",
    pink: "border-pink-400",
    yellow: "border-yellow-400",
    green: "border-green-400",
  }[color];

  return (
    <div
      className={`p-10 bg-[#22223b] shadow-md hover:shadow-xl transition-all duration-300 rounded-xl border-b-4 ${borderColor}`}
    >
      <div className="flex flex-col items-center gap-3 text-center text-gray-300">
        {icon}
        <h4 className="text-lg font-semibold">{title}</h4>
      </div>
    </div>
  );
};

/* ------------------ YOUR DATA ------------------ */
const educationData = [
  {
    year: "2023 - 2025",
    degree: "Master of Computer Applications",
    university: "Anna University",
    location: "India",
    description:
      "Postgraduate degree emphasizing software development, web technologies, and practical application of programming skills in projects and real-world scenarios.",
  },

  {
    year: "2020 - 2023",
    degree: "Bachelor of Computer Science",
    university: "Alagappa University",
    location: "India",
    description:
      "Completed my undergraduate studies with strong focus on software development and web technologies.",
  },
];

const experienceData = [
  {
   
  title: "Python and Java Full-stack Trainer",
  icon: <FaGlobeAmericas size={25} />,
  description: "Trained students on full-stack web applications and modern UI systems.",
  duration: "July 2025 - Dec 2025 (5 months)"
  },
  {
    title: "Web Developer Intern",
    icon: <FaCode size={25} />,
    description:
      "Developed responsive websites .",
    duration: "June 2025 – July 2025 (1 month)",
  },
];
