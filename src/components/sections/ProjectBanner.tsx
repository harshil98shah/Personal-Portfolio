"use client";

import { projectData } from "@/content/projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const ProjectBanner = () => (
  <section className="py-24">
    <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">Selected work</p>
        <h2 className="display-title mt-5 text-5xl font-black md:text-7xl">Projects.</h2>
      </div>
      <Link href="/projects" className="group inline-flex items-center gap-2 text-sm font-bold text-[#7055d9]">
        View all projects
        <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
    <div className="grid gap-5 lg:grid-cols-3">
      {projectData.slice(0, 3).map((project, index) => (
        <article key={project.title} className="group border border-[#e7e9ee] bg-white">
          <div className="relative aspect-[16/11] overflow-hidden bg-[#edf0f4]">
            {project.image ? (
              <Image src={project.image} alt={`${project.title} homepage`} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
            ) : (
              <div className="grid h-full place-items-center bg-[#111827] px-8 text-center">
                <span className="text-2xl font-black text-white">{project.title}</span>
              </div>
            )}
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-black backdrop-blur">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-black">{project.title}</h3>
            <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#667085]">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.slice(0, 3).map((technology) => (
                <span key={technology} className="rounded-full bg-[#f4f5f7] px-3 py-1 text-xs font-semibold text-[#667085]">{technology}</span>
              ))}
            </div>
            {project.liveUrl && (
              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[#7055d9]">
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

export default ProjectBanner;
