"use client";

import Marquee from "react-fast-marquee";

const stack = [
  "Angular",
  "TypeScript",
  "Responsive systems",
  "UI/UX",
  "Azure",
  "REST APIs",
  "Figma",
  "Accessibility",
];

const Myplace = () => (
  <section className="grid gap-8 py-24 lg:grid-cols-2">
    <div>
      <p className="eyebrow">Toolkit</p>
      <h2 className="display-title mt-5 text-4xl font-black md:text-6xl">My stack.</h2>
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#e7e9ee] bg-[#111827] py-5">
        <Marquee speed={40}>
          {stack.map((item) => (
            <span key={item} className="mx-3 rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-white/85">
              {item}
            </span>
          ))}
        </Marquee>
      </div>
    </div>
    <div>
      <p className="eyebrow">Base</p>
      <h2 className="display-title mt-5 text-4xl font-black md:text-6xl">Hyderabad.</h2>
      <div className="mt-8 h-64 overflow-hidden rounded-2xl border border-[#e7e9ee]">
        <iframe
          src="https://www.google.com/maps?q=Hyderabad%2C%20India&output=embed"
          className="h-full w-full"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  </section>
);

export default Myplace;
