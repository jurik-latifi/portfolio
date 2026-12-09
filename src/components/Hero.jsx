import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profilePic from "../assets/profile.jpeg";

const star = "M0,-6 L1.4,-1.9 L5.7,-1.9 L2.3,0.7 L3.5,4.9 L0,2.4 L-3.5,4.9 L-2.3,0.7 L-5.7,-1.9 L-1.4,-1.9 Z";
const stars = [[10, 22], [30, 13], [50, 8], [70, 8], [90, 13], [110, 22]];

const Hero = () => (
  <section className="bg-[#244AA5] text-white px-5 sm:px-8 pt-32 pb-24 min-h-screen flex items-center">
    <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.5fr_1fr] gap-16 items-center">
      <div>
        <svg viewBox="0 0 120 32" className="w-32 mb-8" role="img" aria-label="Six stars">
          {stars.map(([x, y], i) => (
            <path key={i} d={star} fill="#fff" transform={`translate(${x} ${y})`} />
          ))}
        </svg>
        <h1 className="font-display font-extrabold leading-[0.92] tracking-tight text-7xl sm:text-8xl xl:text-9xl">
          Jurik
          <br />
          Latifi
        </h1>
        <p className="mt-8 font-display text-2xl sm:text-3xl text-[#E3B341] font-semibold">
          Full-stack developer from Prishtina.
        </p>
        <p className="mt-5 text-lg text-white/80 max-w-xl leading-relaxed">
          I build web applications from requirements to delivery with React,
          Next.js, Node.js and .NET. I freelance for clients and I'm finishing
          my degree in Computer Science & Engineering at UBT.
        </p>
        <div className="mt-10 flex flex-col items-center lg:items-start gap-6">
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
          <a
            href="#projects"
            className="px-7 py-3 bg-[#E3B341] text-[#14295F] font-bold rounded-full hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            See my work
          </a>
          <a
            href="/Jurik_Latifi_CV.pdf"
            download
            className="px-7 py-3 border-2 border-white/60 font-semibold rounded-full hover:bg-white hover:text-[#244AA5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Download CV
          </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/jurik-latifi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-12 h-12 grid place-items-center rounded-full border-2 border-white/40 text-2xl hover:bg-[#E3B341] hover:border-[#E3B341] hover:text-[#14295F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/jurik-latifi-43939a266/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-12 h-12 grid place-items-center rounded-full border-2 border-white/40 text-2xl hover:bg-[#E3B341] hover:border-[#E3B341] hover:text-[#14295F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      <div className="relative w-72 sm:w-80 mx-auto lg:ml-auto">
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border-2 border-[#E3B341]" />
        <img src={profilePic} alt="Jurik Latifi" className="relative w-full aspect-[3/4] object-cover rounded-t-full bg-[#14295F]" />
      </div>
    </div>
  </section>
);

export default Hero;