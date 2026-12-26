import { Download } from "lucide-react";
import Image from "next/image";
import profileImg from "../../public/profile.jpg";
import Link from "next/link";
import Skils from "@/components/sections/Skils";
import Experience from "@/components/sections/Experience";
import ProjectBanner from "@/components/sections/ProjectBanner";
import { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Harshil | Frontend Angular Developer Portfolio",
  description: "Frontend Developer with expertise in Angular, TypeScript, HTML5, CSS3, Bootstrap. Passionate about building dynamic, responsive web and mobile applications.",
  keywords: [
    "Frontend Web Developer",
    "Angular Developer",
    "UI/UX Developer",
    "Modern Web Development",
    "Responsive Web Design",
  ],
  robots: "index, follow",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Harshil Shah | Senior Frontend Developer",
    description: "Portfolio of Senior Frontend Developer Harshil Shah, specializing in Angular, TypeScript, React, responsive design, and enterprise applications.",
    images: [{ url: "/profile.jpg", width: 1200, height: 630, alt: "Harshil Shah" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshil Shah | Senior Frontend Developer",
    description: "Angular, TypeScript, React, enterprise applications, and frontend engineering.",
    images: ["/profile.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

const Home = () => {
  return (
    <main>
      <section className="container-shell grid min-h-[720px] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="eyebrow">Senior frontend engineer · Hyderabad</p>
          <h1 className="display-title mt-7 max-w-4xl text-[clamp(4rem,9vw,8.5rem)] font-black">
            Building
            <span className="block text-[#7055d9]">digital clarity.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[#667085] md:text-xl">
            I&apos;m Harshil, a senior frontend developer crafting scalable Angular applications with thoughtful interfaces and measurable performance.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className="rounded-full bg-[#111827] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#7055d9]">
              Explore my work
            </Link>
            <Link href="/harshilShahResume.pdf" target="_blank" className="inline-flex items-center gap-2 rounded-full border border-[#d9dde6] bg-white px-6 py-4 text-sm font-bold text-[#344054] transition hover:border-[#7055d9] hover:text-[#7055d9]">
              <Download size={17} />
              Download résumé
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[430px]">
          <div className="absolute -inset-5 rounded-[3rem] border border-[#7055d9]/10" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-[#ebe9df]">
            <Image src={profileImg} alt="Harshil Shah" fill priority sizes="(max-width: 1024px) 430px, 34vw" className="object-cover" />
          </div>
          <div className="surface-line absolute -bottom-5 left-5 right-5 grid grid-cols-3 rounded-2xl p-4 text-center shadow-xl">
            <div><strong className="block text-xl">6+</strong><span className="text-xs text-[#667085]">Years</span></div>
            <div className="border-x border-[#e7e9ee]"><strong className="block text-xl">12+</strong><span className="text-xs text-[#667085]">Projects</span></div>
            <div><strong className="block text-xl">Angular</strong><span className="text-xs text-[#667085]">Core stack</span></div>
          </div>
        </div>
      </section>

      <div className="container-shell border-t border-[#e7e9ee]" />
      <section className="container-shell py-24">
      <Experience />
      <ProjectBanner />
      <Skils />
      </section>
    </main>
  );
};

export default Home;
