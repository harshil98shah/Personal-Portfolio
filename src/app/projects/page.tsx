import MyProjects from "@/components/MyProjects";
import { Metadata } from "next";
import { Code, Sparkles, Zap } from "lucide-react";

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
  viewport: "width=device-width, initial-scale=1.0",
  themeColor: "#000000",
};

const Projects = () => {
  return (
    <main className="flex-none h-auto px-4 md:px-8 lg:px-28 relative w-[100%] m-auto">
      {/* Enhanced Header Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-purple-100 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-20 h-20 bg-purple-200 rounded-full opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-300 rounded-full opacity-20 animate-pulse delay-500"></div>

        {/* Main Content */}
        <div className="relative z-10">
          {/* Icon and Title Row */}
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-purple-600 rounded-xl">
              <Code className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl lg:text-8xl md:text-6xl font-bold text-gray-800">
                My <span className="text-purple-600">Best</span> Creations
              </h1>
            </div>
          </div>

          {/* Enhanced Description */}
          <div className="max-w-4xl">
            <p className="text-gray-800 text-xl lg:text-2xl px-2 border-l-4 lg:border-l-8 border-purple-600 mb-8">
              Designing and Developing Robust and Stylish Web Applications for a
              Decade and Counting
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="text-purple-600" size={24} />
                  <h3 className="text-lg font-semibold text-gray-800">
                    Projects Completed
                  </h3>
                </div>
                <p className="text-3xl font-bold text-purple-600">12+</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="text-purple-600" size={24} />
                  <h3 className="text-lg font-semibold text-gray-800">
                    Technologies
                  </h3>
                </div>
                <p className="text-3xl font-bold text-purple-600">8+</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <Code className="text-purple-600" size={24} />
                  <h3 className="text-lg font-semibold text-gray-800">
                    Years Experience
                  </h3>
                </div>
                <p className="text-3xl font-bold text-purple-600">5+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <MyProjects />
    </main>
  );
};

export default Projects;
