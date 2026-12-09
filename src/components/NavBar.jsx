import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/jl.jpg";

const menuItems = ["Skills", "Projects", "Experience", "Services", "About"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#244AA5] border-b border-white/15 text-white">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-5 sm:px-8 py-3">
          <a
            href="#top"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3"
            aria-label="Jurik Latifi, home"
          >
            <img
              src={logo}
              alt=""
              className="w-10 h-10 rounded-full object-cover border-2 border-[#E3B341]"
            />
            <span className="font-display font-bold text-lg">Jurik Latifi</span>
          </a>

          <div className="hidden md:flex gap-9 font-medium">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white/85 hover:text-[#E3B341] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden text-2xl p-2"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: outside <nav> so it covers the whole screen */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-[#14295F] text-white flex flex-col items-center pt-28 gap-8 font-display text-3xl font-bold transition-all duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {menuItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setIsOpen(false)}
            className="hover:text-[#E3B341] transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </>
  );
};

export default Navbar;
