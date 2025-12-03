import React from "react";
import { FaGithub } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description: "My personal portfolio built using React and TailwindCSS.",
      link: "https://github.com/demo-portfolio",
      tech: ["React", "TailwindCSS", "JavaScript"],
      image: "https://via.placeholder.com/400x220?text=Weather+App",
    },
    {
      title: "Task Manager App",
      description: "Python Full-stack app to manage daily tasks efficiently.",
      link: "https://github.com/demo-taskmanager",
      tech: ["HTML", "MySQL", "Python", "Django"],
      image: "/assets/project1.PNG",
    },
    {
      title: "Weather App",
      description: "Weather forecast app using API integration.",
      link: "https://github.com/demo-weather",
      tech: ["HTML", "CSS", "JavaScript", "Weather API"],
      image: "/assets/project2.PNG",
    },
    {
      title: "Login Authentication System",
      description: "Secure login signup system built using MERN.",
      link: "https://github.com/demo-auth",
      tech: ["MongoDB", "Express", "React", "NodeJS"],
      image: "https://via.placeholder.com/400x220?text=Auth+System",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0f0c29] text-white flex flex-col justify-start items-center pt-24 pb-20 px-6 md:px-20"
    >
      <h2 className="mb-8 text-4xl font-bold text-cyan-400">Projects</h2>

      <div className="grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <div
            key={i}
            className="relative bg-[#1a1a2e] p-6 rounded-xl border border-cyan-700 shadow-xl hover:scale-105 transition overflow-hidden"
          >
            {/* Project Image */}
            <img
              src={p.image}
              alt={p.title}
              className="object-cover w-full h-48 mb-4 border rounded-lg border-cyan-700"
            />

            {/* Project Title */}
            <h3 className="text-2xl font-bold text-cyan-300">{p.title}</h3>
            <p className="mt-2 text-gray-300">{p.description}</p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mt-4">
              {p.tech.map((t, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm font-semibold text-blue-400 bg-[#0f0c29] border border-cyan-500/30 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* GitHub Icon */}
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute text-2xl transition top-4 right-4 text-cyan-400 hover:text-white"
              title="View Code on GitHub"
            >
              <FaGithub />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
