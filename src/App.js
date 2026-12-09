import React from "react";
import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Services from "./components/Services";
import About from "./components/About";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="bg-primary text-text scroll-smooth">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <About />
      <Footer />
    </div>
  );
};

export default App;