"use client";

import React from "react";

export default function TechTicker() {
  const techs = [
    "PYTHON",
    "REACT",
    "JAVASCRIPT",
    "AI & MACHINE LEARNING",
    "GITHUB",
    "DOCKER",
    "FIGMA",
    "NODE.JS",
    "AWS CLOUD",
    "TENSORFLOW",
    "LANGAGE C",
    "NEXT.JS",
    "CYBERSECURITY",
    "ALGORITHMIQUE",
  ];

  return (
    <div className="w-full gradient-bg py-3.5 overflow-hidden shadow-inner select-none relative">
      <div className="flex w-max animate-marquee">
        {/* Set 1 */}
        <div className="flex items-center gap-8 md:gap-12 shrink-0 pr-8 md:pr-12 text-sm sm:text-base md:text-lg font-extrabold text-white tracking-widest uppercase">
          {techs.map((tech, idx) => (
            <span key={`t1-${idx}`} className="flex items-center gap-8 md:gap-12 shrink-0">
              <span className="hover:text-white/80 transition-colors drop-shadow-sm">{tech}</span>
              <span className="text-white/40 text-xs">•</span>
            </span>
          ))}
        </div>

        {/* Set 2 (Duplicate for continuous seamless loop) */}
        <div className="flex items-center gap-8 md:gap-12 shrink-0 pr-8 md:pr-12 text-sm sm:text-base md:text-lg font-extrabold text-white tracking-widest uppercase" aria-hidden="true">
          {techs.map((tech, idx) => (
            <span key={`t2-${idx}`} className="flex items-center gap-8 md:gap-12 shrink-0">
              <span className="hover:text-white/80 transition-colors drop-shadow-sm">{tech}</span>
              <span className="text-white/40 text-xs">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
