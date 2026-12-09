import React from "react";

const groups = [
  ["Languages", ["JavaScript", "TypeScript", "Java", "C#"]],
  ["Frontend", ["React", "Next.js", "HTML", "CSS", "Bootstrap", "Ant Design"]],
  ["Backend & APIs", ["Node.js", "Express.js", ".NET Core", "REST APIs", "GraphQL", "Prisma"]],
  ["Databases", ["PostgreSQL", "MySQL", "SQL"]],
  ["Tools", ["Git", "Docker", "Jira", "Figma", "VS Code", "Visual Studio"]],
];

const Skills = () => (
  <section id="skills" className="bg-[#F4F5F9] text-[#0F1B3D] py-24 px-5 sm:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display text-4xl sm:text-5xl font-bold mb-12">What I work with</h2>
      <div>
        {groups.map(([title, items]) => (
          <div key={title} className="border-t border-[#0F1B3D]/15 py-6 grid md:grid-cols-[220px_1fr] gap-4">
            <h3 className="font-display text-xl font-bold text-[#244AA5]">{title}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((s) => (
                <li key={s} className="bg-white border border-[#0F1B3D]/15 rounded-full px-4 py-1.5 font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;