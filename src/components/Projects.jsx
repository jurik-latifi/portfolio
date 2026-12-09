import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// TODO: GitHub could not be read automatically. Edit each `desc` and `tech`
// to match the real project, and add a `demo` URL to any deployed project.
const featured = [
  { title: "AI CV Screening", desc: "Tool that uses AI to screen and evaluate CVs.", tech: [], link: "https://github.com/jurik-latifi/ai-cv-screening" },
  { title: "The Lobby Dev", desc: "", tech: [], link: "https://github.com/jurik-latifi/thelobbydev" },
  { title: "Dev Tasklist", desc: "Task list app for developers to track their work.", tech: [], link: "https://github.com/jurik-latifi/dev-tasklist-main" },
  { title: "Exit Poll", desc: "Full-stack polling application with a React frontend and a .NET (C#) backend.", tech: ["React", ".NET", "C#"], link: "https://github.com/ademademii/ExitPoll" },
];

const more = [
  { title: "Portfolio Website", tech: ["React", "Tailwind"], link: "https://github.com/jurik-latifi/portfolio", demo: "https://portfolio-jurik.vercel.app/" },
  { title: "Wox Training App", tech: ["React", "Express.js"], link: "https://github.com/juriklatifi/wox-training-app" },
  { title: "Shpiragu E-commerce", tech: ["React"], link: "https://github.com/florentimeri/shpiragu" },
  { title: "Parking Prishtina", tech: ["HTML", "CSS"], link: "https://github.com/juriklatifi/Parking-Prishtina" },
];

const Tags = ({ tech }) =>
  tech.length === 0 ? null : (
    <ul className="flex flex-wrap gap-2 mt-3">
      {tech.map((t) => (
        <li key={t} className="border border-[#E3B341]/60 text-[#E3B341] text-sm px-3 py-0.5 rounded-full">{t}</li>
      ))}
    </ul>
  );

const Projects = () => (
  <section id="projects" className="bg-[#14295F] text-white py-24 px-5 sm:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display text-4xl sm:text-5xl font-bold mb-12">Selected projects</h2>

      {featured.map((p) => (
        <article key={p.title} className="border-t border-white/20 py-8 grid md:grid-cols-[1fr_1.6fr_auto] gap-4 md:gap-10 items-start">
          <h3 className="font-display text-3xl font-bold">{p.title}</h3>
          <div>
            {p.desc && <p className="text-white/80 text-lg leading-relaxed">{p.desc}</p>}
            <Tags tech={p.tech} />
          </div>
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#E3B341] font-semibold hover:text-white transition-colors">
            <FaGithub /> Source code
          </a>
        </article>
      ))}

      <h3 className="font-display text-2xl font-bold mt-16 mb-4">More work</h3>
      <ul>
        {more.map((p) => (
          <li key={p.title} className="border-t border-white/20 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-lg">{p.title}</p>
              <Tags tech={p.tech} />
            </div>
            <div className="flex gap-5 text-[#E3B341] text-xl">
              {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live site`} className="hover:text-white"><FaExternalLinkAlt /></a>}
              <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="hover:text-white"><FaGithub /></a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;