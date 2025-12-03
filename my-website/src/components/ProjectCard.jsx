import React from "react";

const ProjectCard = ({ title, description, link }) => {
  return (
    <div className="bg-[#1a1a2e] border border-cyan-500/30 p-6 rounded-xl hover:scale-105 transition shadow-lg">
      <h3 className="text-xl font-semibold text-cyan-400 mb-2">{title}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      <a
        href={link}
        target="_blank"
        className="text-cyan-400 hover:text-cyan-300"
      >
        View Project →
      </a>
    </div>
  );
};

export default ProjectCard;
