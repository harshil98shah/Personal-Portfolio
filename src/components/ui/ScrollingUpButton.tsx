"use client";
import React, { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

const ScrollButtons = () => {
  const [showScrollUp, setShowScrollUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Show Scroll Up button after scrolling past 100vh
      setShowScrollUp(scrollY > windowHeight);

    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll Up Button */}
      <div
        className={`fixed bottom-8 right-8 z-50 transition-all duration-500 ${
          showScrollUp
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        onClick={scrollToTop}
      >
        <div className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#111827] shadow-lg transition hover:bg-[#7055d9]">
          <ChevronUp className="h-5 w-5 text-white" />
        </div>
      </div>
    </>
  );
};

export default ScrollButtons;
