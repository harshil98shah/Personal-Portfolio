import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const experience = [
  {
    company: "Evoke Technologies",
    role: "Senior Front End Developer",
    period: "Dec 2021 — Present",
    location: "Hyderabad, India",
    url: "https://www.evoketechnologies.com",
    technologies: ["Angular 16+", "TypeScript", "RxJS", "NgRx", "REST APIs", "SCSS"],
    summary: "Delivered 8+ enterprise Angular applications and 100+ reusable components with cross-browser support. Uses Claude, Copilot, and project-specific agents and skills for faster development and review.",
  },
  {
    company: "VedikIn Solutions",
    role: "Web Developer",
    period: "Apr 2021 — Nov 2021",
    location: "Gandhinagar, India",
    url: "https://www.vedikin.com/",
    technologies: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript"],
    summary: "Contributed to 4+ full-stack projects and maintained 15+ responsive WordPress interfaces.",
  },
  {
    company: "Uplers",
    role: "Junior WordPress Developer",
    period: "Jan 2020 — Mar 2021",
    location: "Ahmedabad, India",
    url: "https://www.uplers.com/",
    technologies: ["WordPress", "Bootstrap", "HTML5", "CSS3", "Figma"],
    summary: "Built 27+ responsive WordPress UIs and converted 26+ PSD/Figma designs into pixel-perfect HTML.",
  },
];

const Experience = () => (
  <section className="py-16">
    <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">Career</p>
        <h2 className="display-title mt-5 text-5xl font-black md:text-7xl">Experience.</h2>
      </div>
      <p className="max-w-md text-base leading-7 text-[#667085]">
        Building maintainable interfaces, reusable systems, and product experiences across enterprise and client projects.
      </p>
    </div>
    <div className="border-t border-[#dfe3ea]">
      {experience.map((item, index) => (
        <article key={item.company} className="grid gap-5 border-b border-[#dfe3ea] py-8 md:grid-cols-[64px_1fr_1fr] md:items-start">
          <span className="text-sm font-bold text-[#98a2b3]">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <Link href={item.url} target="_blank" className="group inline-flex items-center gap-2 text-xl font-black text-[#111827]">
              {item.company}
              <ArrowUpRight size={17} className="text-[#7055d9] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <p className="mt-2 text-sm font-bold text-[#7055d9]">{item.role}</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-[#667085]"><MapPin size={15} />{item.location}</p>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#667085]">{item.summary}</p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#344054]">{item.period}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.technologies.map((technology) => (
                <span key={technology} className="rounded-full border border-[#e7e9ee] bg-white px-3 py-1.5 text-xs font-semibold text-[#667085]">
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
