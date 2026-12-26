"use client";

import { projectData } from "@/content/projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const MyProjects = () => (
  <section className="pb-24">
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projectData.map((project, index) => (
        <article
          key={project.title}
          className="group border border-[#e7e9ee] bg-white"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-[#edf0f4]">
            {project.image ? (
              <Image src={project.image} alt={`${project.title} project homepage`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.02]" />
            ) : (
              <div className="grid h-full place-items-center bg-[#111827] px-8 text-center">
                <span className="text-4xl font-black text-white">{project.title}</span>
              </div>
            )}
            <span className="absolute right-5 top-5 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-xs font-black backdrop-blur">
              {String(index + 1).padStart(2, "0")} / {String(projectData.length).padStart(2, "0")}
            </span>
          </div>
          <div className="p-7 md:p-8">
            <h2 className="text-3xl font-black tracking-tight">{project.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#667085] md:text-base">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span key={technology} className="rounded-full border border-[#e7e9ee] px-3 py-1.5 text-xs font-semibold text-[#667085]">{technology}</span>
              ))}
            </div>
            {project.liveUrl && (
              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 border-b border-[#7055d9] pb-1 text-sm font-black text-[#7055d9]">
                Visit live site
                <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default MyProjects;
