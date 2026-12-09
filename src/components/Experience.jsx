import React from "react";

const work = [
  {
    role: "Freelance Full-Stack Developer",
    org: "Self-employed",
    period: "2024 – Present",
    points: [
      "Build web applications for clients end to end, from gathering requirements to delivery.",
      "Develop responsive frontends and REST APIs with React, Next.js, TypeScript and Node.js.",
      "Work directly with clients to define features, share progress and handle revisions.",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "Pabau",
    period: "Sep 2024 – Nov 2024",
    points: [
      "Contributed to full-stack features for Pabau's web platform.",
      "Optimized web application performance and improved software functionality.",
      "Worked on improvements to the product's user experience.",
    ],
  },
  {
    role: "Sales Assistant & Social Media Marketing",
    org: "Family business, second-hand clothing store",
    period: "2017 – Present",
    points: [
      "Create and manage content for the shop's Instagram and Facebook pages.",
      "Support daily operations, customer relationships and sales.",
      "Improve internal processes to make daily work more efficient.",
    ],
  },
  {
    role: "Sales Assistant",
    org: "Bershka",
    period: "2021 – 2022",
    points: [
      "Advised customers on product selection and kept service consistent.",
      "Managed inventory, handled cash and kept accurate sales records.",
    ],
  },
];

const education = [
  {
    title: "BSc, Computer Science and Engineering",
    org: "UBT, University for Business and Technology",
    period: "2020 – Present",
  },
  {
    title: "High School Diploma",
    org: "Sami Frashëri High School",
    period: "2017 – 2020",
  },
];

const courses = [
  { name: "Full Stack Development", provider: "Probit Academy", hours: "72 h" },
  { name: "Full Stack Development", provider: "Wox 90s L.L.C.", hours: "72 h" },
  { name: ".NET Core & React", provider: "Udemy", hours: "36.5 h" },
  { name: "Java Programming", provider: "UBT", hours: "32 h" },
];

const Experience = () => (
  <section id="experience" className="bg-white text-[#0F1B3D] py-24 px-5 sm:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display text-4xl sm:text-5xl font-bold mb-12">Experience</h2>
      {work.map((job) => (
        <div key={job.role + job.org} className="border-t border-[#0F1B3D]/15 py-8 grid md:grid-cols-[200px_1fr] gap-3 md:gap-10">
          <p className="text-[#244AA5] font-semibold">{job.period}</p>
          <div>
            <h3 className="font-display text-2xl font-bold">{job.role}</h3>
            <p className="text-[#0F1B3D]/60 mb-3">{job.org}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#0F1B3D]/85 leading-relaxed">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </div>
      ))}

      <div className="grid md:grid-cols-2 gap-12 mt-16">
        <div>
          <h3 className="font-display text-3xl font-bold mb-4">Education</h3>
          {education.map((e) => (
            <div key={e.title} className="border-t border-[#0F1B3D]/15 py-4">
              <p className="text-[#244AA5] font-semibold">{e.period}</p>
              <p className="font-bold">{e.title}</p>
              <p className="text-[#0F1B3D]/70">{e.org}</p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="font-display text-3xl font-bold mb-4">Courses</h3>
          {courses.map((c) => (
            <div key={c.provider + c.name} className="border-t border-[#0F1B3D]/15 py-4 flex justify-between gap-4">
              <p><span className="font-bold">{c.name}</span><span className="block text-[#0F1B3D]/70">{c.provider}</span></p>
              <p className="text-[#244AA5] font-semibold whitespace-nowrap">{c.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;