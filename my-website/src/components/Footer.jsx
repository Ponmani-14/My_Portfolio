import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-gray-400 text-center py-6">
      <p>
        © {new Date().getFullYear()} Ponmani. Built with{" "}
        <span className="text-cyan-400">React & TailwindCSS</span>.
      </p>
    </footer>
  );
};

export default Footer;
