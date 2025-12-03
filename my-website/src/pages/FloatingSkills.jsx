import React from "react";

/*
  FloatingSkills.jsx
  ------------------
  This component shows a responsive grid of floating skill icons.
  Make sure your skill images are stored inside: public/assets/
*/

const skills = [
  { name: "HTML", src: "/assets/html.png" },
  { name: "CSS", src: "/assets/css.jpg" },
  { name: "Boostrapandtailwind", src: "/assets/boostrapandtailwindcss.jpg" },
  { name: "Figma", src: "/assets/figma.png" },
  { name: "JavaScript", src: "/assets/Javascript.png" },
  { name: "nodejs", src: "/assets/nodejs.png" },
  { name: "React", src: "/assets/reactjs.png" },
  { name: "Mysql", src: "/assets/mysql.png" },
  { name: "c", src: "/assets/c.png"},
  { name: "Pyhon", src: "/assets/python.png"},
  { name: "Java", src: "/assets/java.png"},
  { name: "Docker", src: "/assets/docker.png"},
  { name: "Git", src: "/assets/git.png"},




];

export default function FloatingSkills() {
  return (
    <section className="max-w-6xl px-6 py-16 mx-auto text-center lg:px-8">
      <h2 className="mb-10 text-3xl font-bold text-cyan-400 md:text-4xl">
       Extra Skills
      </h2>

      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 justify-items-center">
        {skills.map((skill, idx) => (
          <div
            key={skill.name}
            className="flex items-center justify-center w-24 h-24 rounded-full shadow-lg bg-gradient-to-br from-gray-800 to-pink-400 animate-float"
            style={{ animationDelay: `${idx * 0.15}s` }}
          >
            <img
              src={skill.src}
              alt={skill.name}
              className="object-contain w-12 h-12"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

