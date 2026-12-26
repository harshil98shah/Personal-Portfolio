import MyProjects from "@/components/sections/MyProjects";
import { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Projects | Harshil Shah - Frontend Developer",
  description:
    "Explore projects developed by Harshil Shah, a frontend web developer specializing in Angular, TypeScript, and modern web technologies.",
  keywords: [
    "Web Development Projects",
    "Frontend Projects",
    "JavaScript Projects",
    "TypeScript Projects",
    "UI/UX Development",
    "Modern Web Applications",
    "Responsive Websites",
  ],
  robots: "index, follow",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    title: "Projects | Harshil Shah",
    description: "Explore Harshil Shah's frontend projects including EZDoor, MyDoor 3.0, WebGen 3.0, AAOS, and HDDC Refresh.",
    images: [{ url: "/assets/projects/ezdoor.png", alt: "EZDoor project preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Harshil Shah",
    description: "Selected Angular, TypeScript, and responsive frontend projects.",
    images: ["/assets/projects/ezdoor.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

const Projects = () => {
  return (
    <main className="container-shell pb-4 pt-32">
      <header className="grid gap-8 border-b border-[#e7e9ee] pb-16 lg:grid-cols-[1fr_420px] lg:items-end">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h1 className="display-title mt-6 text-[clamp(4.5rem,10vw,9rem)] font-black">Projects<span className="text-[#7055d9]">.</span></h1>
        </div>
        <p className="text-lg leading-8 text-[#667085]">
          A selection of scalable web applications spanning door visualization, commercial purchasing, and responsive digital experiences.
        </p>
      </header>
      <div className="grid grid-cols-3 border-b border-[#e7e9ee] py-7">
        {[
          ["12+", "Projects"],
          ["8+", "Technologies"],
          ["6+", "Years"],
        ].map(([value, label], index) => (
          <div key={label} className={index > 0 ? "border-l border-[#e7e9ee] pl-6" : ""}>
            <strong className="block text-3xl font-black text-[#7055d9] md:text-5xl">{value}</strong>
            <span className="mt-1 block text-xs font-bold uppercase tracking-widest text-[#98a2b3]">{label}</span>
          </div>
        ))}
      </div>
      <div className="pt-14">
        <MyProjects />
      </div>
    </main>
  );
};

export default Projects;
