import Experience from "@/components/sections/Experience";
import Myplace from "@/components/sections/Myplace";
import { Metadata, Viewport } from "next";
import { BadgeCheck, GraduationCap, Heart, Languages, Target, UserRound, WandSparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Harshil Shah - Frontend Developer",
  description:
    "Learn more about Harshil, a frontend web developer specializing in Angular, TypeScript, and modern web technologies.",
  keywords: [
    "About Harshil Shah",
    "Frontend Developer",
    "Angular Developer",
    "UI/UX Developer",
    "Software Engineer",
    "Modern Web Technologies",
  ],
  robots: "index, follow",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: "/about",
    title: "About | Harshil Shah",
    description: "Senior Frontend Developer experience, education, certifications, technical skills, and AI-assisted delivery workflow.",
    images: [{ url: "/profile.jpg", alt: "Harshil Shah" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Harshil Shah",
    description: "Experience, education, skills, and AI-assisted delivery workflow.",
    images: ["/profile.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

const About = () => {
  return (
    <main className="container-shell pb-4 pt-32">
      <header className="grid gap-10 border-b border-[#e7e9ee] pb-16 lg:grid-cols-[1fr_0.75fr] lg:items-end">
        <div>
          <p className="eyebrow">About</p>
          <h1 className="display-title mt-6 text-[clamp(4.5rem,10vw,9rem)] font-black">Human.<span className="block text-[#7055d9]">Driven.</span></h1>
        </div>
        <p className="text-lg leading-8 text-[#667085]">
          I am a Senior Frontend Developer who turns complex product requirements into clear, accessible, and maintainable frontend experiences. I regularly use AI tools in my daily workflow, including Claude, GitHub Copilot, and ChatGPT, and I create project agents and reusable skills to accelerate analysis, implementation, testing, and delivery.
        </p>
      </header>
      <section className="grid gap-px border-b border-[#e7e9ee] bg-[#e7e9ee] md:grid-cols-2 lg:grid-cols-4">
        {[
          [UserRound, "Purpose", "I build with a clear understanding of the user and the product outcome."],
          [Target, "Focus", "Every implementation decision supports a concrete and measurable goal."],
          [Heart, "Empathy", "I prioritize usability, accessibility, and respectful collaboration."],
          [WandSparkles, "Craft", "I care about detail across code quality, performance, and visual polish."],
        ].map(([Icon, title, copy]) => {
          const CardIcon = Icon as typeof UserRound;
          return (
            <article key={title as string} className="bg-[var(--paper)] p-7">
              <CardIcon className="text-[#7055d9]" size={24} />
              <h2 className="mt-8 text-xl font-black">{title as string}</h2>
              <p className="mt-3 text-sm leading-6 text-[#667085]">{copy as string}</p>
            </article>
          );
        })}
      </section>
      <section className="grid gap-8 border-b border-[#e7e9ee] py-16 md:grid-cols-[0.7fr_1fr] md:items-center">
        <div>
          <p className="eyebrow">AI-assisted delivery</p>
          <h2 className="display-title mt-5 text-4xl font-black md:text-6xl">Smarter workflows.</h2>
        </div>
        <p className="max-w-2xl text-base leading-8 text-[#667085]">
          I use Claude, GitHub Copilot, ChatGPT, and project-specific agents and skills to improve engineering productivity. These workflows help with code exploration, implementation planning, component development, security review, debugging, testing, and documentation.
        </p>
      </section>
      <section className="grid gap-8 border-b border-[#e7e9ee] py-24 md:grid-cols-3">
        <article>
          <GraduationCap className="text-[#7055d9]" size={24} />
          <p className="eyebrow mt-6">Education</p>
          <div className="mt-5 space-y-5">
            <div>
              <h2 className="font-black">Master&apos;s in Computer Science</h2>
              <p className="mt-1 text-sm leading-6 text-[#667085]">Gujarat Law Society (GLS), Ahmedabad<br />Jul 2018 — May 2020</p>
            </div>
            <div>
              <h2 className="font-black">Bachelor&apos;s in Computer Science</h2>
              <p className="mt-1 text-sm leading-6 text-[#667085]">Ganpat University, Mehsana<br />Apr 2015 — Jul 2018</p>
            </div>
          </div>
        </article>
        <article>
          <BadgeCheck className="text-[#7055d9]" size={24} />
          <p className="eyebrow mt-6">Certifications</p>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-[#667085]">
            <li>JavaScript — The Complete Guide (Beginner to Advanced), 2022</li>
            <li>Angular — The Complete Guide (2024 Edition)</li>
            <li>EvoHack 2026 — Evoke Technology Hackathon participant</li>
          </ul>
        </article>
        <article>
          <Languages className="text-[#7055d9]" size={24} />
          <p className="eyebrow mt-6">Languages</p>
          <ul className="mt-5 space-y-3 text-sm font-semibold text-[#667085]">
            <li>English</li>
            <li>Hindi</li>
            <li>Gujarati</li>
          </ul>
        </article>
      </section>
      <Myplace />
      <Experience />
    </main>
  );
};

export default About;
