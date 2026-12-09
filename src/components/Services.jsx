import React from "react";

const services = [
  ["Web development", "Full-stack solutions with React, Next.js and Node.js."],
  ["Responsive design", "Sites that work on every device and screen size."],
  ["Freelance projects", "CMS integration and custom websites, from brief to launch."],
  ["Maintenance & upgrades", "Keeping your website fast, secure and up to date."],
  ["Custom web apps & APIs", "Web applications and API integrations built for your needs."],
  ["Consulting", "Technical advice, planning and strategy for web projects."],
];

const Services = () => (
  <section id="services" className="bg-[#F4F5F9] text-[#0F1B3D] py-24 px-5 sm:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display text-4xl sm:text-5xl font-bold mb-12">How I can help</h2>
      <div className="grid md:grid-cols-2 gap-x-14">
        {services.map(([title, desc]) => (
          <div key={title} className="border-t border-[#0F1B3D]/15 py-6">
            <h3 className="font-display text-2xl font-bold text-[#244AA5]">{title}</h3>
            <p className="mt-1 text-[#0F1B3D]/75 text-lg">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;