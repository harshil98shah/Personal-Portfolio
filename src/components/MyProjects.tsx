"use client";

import { projectData } from "@/data/projectData";
import Image from "next/image";
import React from "react";

const MyProjects = () => {
  return (
    <section className="pb-32">
      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {projectData.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
          >
            {/* Project Image Container */}
            <div className="relative h-64 lg:h-80 overflow-hidden bg-gradient-to-br from-purple-50 to-gray-100">
              <Image
                src={item.image}
                alt={`${item.title} project preview`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>

            {/* Project Content */}
            <div className="p-6 lg:p-8">
              {/* Project Number */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                  Project {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                {item.title}
              </h3>

              {/* Project Description */}
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed mb-6">
                {item.description}
              </p>

              {/* Technologies Used */}
              <div className="flex flex-wrap gap-2 mb-6">
                {item.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-purple-100 hover:text-purple-700 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 w-16 h-16 bg-purple-100 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-0 group-hover:scale-100"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 bg-purple-200 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 transform scale-0 group-hover:scale-100 delay-100"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyProjects;
