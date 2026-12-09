import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const contacts = [
  [<FaEnvelope />, "jurik.latifi@gmail.com", "mailto:jurik.latifi@gmail.com"],
  [<FaWhatsapp />, "+383 43 929 039", "https://wa.me/38343929039"],
  [<FaLinkedin />, "linkedin.com/in/jurik-latifi", "https://www.linkedin.com/in/jurik-latifi-43939a266/"],
  [<FaGithub />, "github.com/jurik-latifi", "https://github.com/jurik-latifi"],
];

const About = () => (
  <section id="about" className="bg-[#244AA5] text-white py-24 px-5 sm:px-8">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mb-8">About me</h2>
        <div className="space-y-5 text-lg text-white/85 leading-relaxed max-w-prose">
          <p>I'm a full-stack developer and a Computer Science & Engineering student at UBT in Prishtina. I build web applications with React, Next.js, Node.js and TypeScript, and I've worked with .NET Core, PostgreSQL and Prisma on the backend.</p>
          <p>I interned as a software engineer at Pabau, working on features, performance and user experience. Since 2024 I've freelanced for clients, handling requirements, development and revisions.</p>
          <p>I've also helped run my family's second-hand clothing store since 2017, including its Instagram and Facebook pages. It taught me how to talk to customers and keep a business running day to day.</p>
          <p>I'm looking for a role where I can ship production software and keep growing as an engineer.</p>
        </div>
      </div>
      <div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mb-8">Let's talk</h2>
        <p className="text-lg text-white/85 mb-8">For freelance projects, collaborations or job opportunities.</p>
        <ul>
          {contacts.map(([icon, label, href]) => (
            <li key={href} className="border-t border-white/25">
              <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 py-4 text-lg font-medium hover:text-[#E3B341] transition-colors">
                <span className="text-2xl text-[#E3B341]">{icon}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;