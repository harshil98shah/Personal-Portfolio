const groups = [
  {
    number: "01",
    title: "Frontend",
    skills: ["Angular v16-v22", "TypeScript", "React.js/ React Typescript", "JavaScript ES6+", "HTML5", "SCSS", "Bootstrap 5", "Angular Material", "Tailwind CSS", "Responsive design", "Cross-browser support", "Accessibility"],
  },
  {
    number: "02",
    title: "Design",
    skills: ["Responsive design", "Pixel-perfect UI", "Cross-browser support", "Figma", "Accessibility"],
  },
  {
    number: "03",
    title: "Delivery",
    skills: ["NgRx", "RxJS", "REST APIs", "HTTP Client", "Reusable components", "Git & GitHub", "Azure DevOps", "Agile collaboration", "Claude & Copilot", "AI agents & skills", "Performance optimization", "Code reviews"],
  },
];

const Skils = () => (
  <section className="py-24">
    <div className="mb-10">
      <p className="eyebrow">Capabilities</p>
      <h2 className="display-title mt-5 text-5xl font-black md:text-7xl">Skills.</h2>
    </div>
    <div className="grid border-l border-t border-[#e2e5eb] md:grid-cols-3">
      {groups.map((group) => (
        <article key={group.title} className="border-b border-r border-[#e2e5eb] bg-white p-7 md:p-9">
          <span className="text-xs font-black tracking-widest text-[#7055d9]">{group.number}</span>
          <h3 className="mt-8 text-2xl font-black">{group.title}</h3>
          <ul className="mt-6 space-y-3">
            {group.skills.map((skill) => (
              <li key={skill} className="flex items-center gap-3 text-sm text-[#667085]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7055d9]" />
                {skill}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Skils;
