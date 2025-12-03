import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Skills", to: "/skills" },
    { name: "Projects", to: "/projects" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full shadow-lg bg-gradient-to-r from-purple-400 via-cyan-500 to-purple-400 backdrop-blur-md">
      <div className="flex items-center justify-between max-w-6xl px-6 py-4 mx-auto">

        {/* ANIMATED NAME */}
        <h1 className="text-3xl font-extrabold text-transparent bg-gradient-to-r from-fuchsia-700 via-slate-600 to-rose-500 bg-clip-text animate-gradient">
          Ponmani
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden space-x-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="font-medium text-white transition-all hover:text-yellow-300 hover:scale-110"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          className="text-3xl text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="pb-4 text-center md:hidden bg-black/50">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-white transition-all hover:text-yellow-300 hover:scale-105"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
