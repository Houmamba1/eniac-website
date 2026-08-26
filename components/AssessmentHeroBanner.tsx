"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  Info,
  Code2,
  Cpu,
  Shield,
  Layers,
  X,
  BrainCircuit,
  Bot,
} from "lucide-react";

export default function AssessmentHeroBanner() {
  const [showInfoModal, setShowInfoModal] = useState(false);

  const scrollToAssessment = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("assessment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-8 px-4 md:px-margin-desktop max-w-container-max mx-auto select-none">
      {/* Main Glass Card matching reference screenshot */}
      <div className="relative rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-14 bg-white/95 backdrop-blur-xl border border-purple-100 shadow-[0_15px_50px_-10px_rgba(123,34,222,0.1)] overflow-hidden">
        
        {/* Subtle Background Glow */}
        <div className="absolute -top-10 -right-10 w-96 h-96 bg-gradient-to-br from-purple-200/40 via-fuchsia-100/30 to-transparent rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-gradient-to-tr from-indigo-100/40 via-purple-100/30 to-transparent rounded-full blur-[100px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          
          {/* ========================================================================= */}
          {/* LEFT: BADGE, HEADLINE, DESCRIPTION & BUTTONS                              */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* 2. Headline matching screenshot */}

            {/* 2. Headline matching screenshot */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1435] leading-tight tracking-tight mb-4">
              Découvre ton <br />
              <span className="gradient-text">potentiel IT</span>
            </h2>

            {/* 3. Description */}
            <p className="text-xs sm:text-sm md:text-base text-on-surface-variant font-medium leading-relaxed max-w-lg mb-8">
              Évalue tes compétences en quelques minutes et accède à des parcours de formation personnalisés. Conçu pour les esprits innovants d&apos;ENIAC.
            </p>

            {/* 4. Action Buttons (Commencer le Test & En savoir plus) */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#assessment"
                onClick={scrollToAssessment}
                className="inline-flex items-center gap-2 gradient-bg text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-[0_8px_20px_rgba(124,58,237,0.35)] hover:shadow-[0_12px_28px_rgba(124,58,237,0.5)] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Commencer le Test</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setShowInfoModal(true)}
                className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-[#7C3AED] font-extrabold text-xs sm:text-sm px-5 py-3.5 rounded-full border border-purple-200/90 shadow-sm transition-all duration-200 hover:scale-105"
              >
                <Info className="w-4 h-4 text-[#7C3AED]" />
                <span>En savoir plus</span>
              </button>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* RIGHT: CIRCULAR 3D NEURAL BRAIN LENS & FLOATING BADGES                    */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            
            {/* Floating background pill badges */}
            <div className="absolute -top-4 left-6 z-0 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-purple-100 flex items-center gap-1.5 text-xs font-bold text-[#1E1435] animate-bounce">
              <Code2 className="w-3.5 h-3.5 text-purple-600" />
              <span>&lt;/&gt; Python & C</span>
            </div>

            <div className="absolute -bottom-4 right-4 z-0 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-purple-100 flex items-center gap-1.5 text-xs font-bold text-[#1E1435] animate-pulse">
              <Cpu className="w-3.5 h-3.5 text-secondary" />
              <span>Data Science & IA</span>
            </div>

            {/* Circular 3D Floating Lens */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-tr from-purple-300 via-white to-fuchsia-300 shadow-[0_20px_50px_-10px_rgba(123,34,222,0.3)] flex items-center justify-center group hover:scale-105 transition-transform duration-500">
              
              {/* Inner Circle Frame with Holographic Glass Sphere */}
              <div className="w-full h-full rounded-full bg-white border-2 border-white flex items-center justify-center overflow-hidden relative shadow-inner">
                <Image
                  src="/images/assessment-glass-sphere.png"
                  alt="Holographic AI Brain Test Visual"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  priority
                />
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* INFORMATIONAL MODAL (En savoir plus)                                      */}
      {/* ========================================================================= */}
      {showInfoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setShowInfoModal(false)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 relative animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-surface-container hover:bg-black hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-extrabold text-[#1E1435]">
                Comment fonctionne l&apos;Évaluation ?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-on-surface-variant font-medium leading-relaxed mb-5">
              L&apos;évaluation de niveau ENIAC analyse vos compétences techniques actuelles à travers 3 filières clés pour vous orienter vers les ateliers et bootcamps les plus pertinents :
            </p>

            <div className="space-y-3 mb-6">
              <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-start gap-3">
                <Code2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#1E1435]">Web Development</h4>
                  <p className="text-[11px] text-on-surface-variant">Front-end moderne, React.js, Next.js et communication réseau.</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-start gap-3">
                <Cpu className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#1E1435]">AI & Data Science</h4>
                  <p className="text-[11px] text-on-surface-variant">Machine Learning, manipulation de données et architectures IA.</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-start gap-3">
                <Shield className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#1E1435]">Cybersecurity & Systèmes</h4>
                  <p className="text-[11px] text-on-surface-variant">Algorithmique en C, gestion mémoire et sécurisation web.</p>
                </div>
              </div>
            </div>

            <a
              href="#assessment"
              onClick={(e) => {
                setShowInfoModal(false);
                scrollToAssessment(e);
              }}
              className="w-full py-3.5 rounded-full gradient-bg text-white font-extrabold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
            >
              <span>Passer le test maintenant</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
