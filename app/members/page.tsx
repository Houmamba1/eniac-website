"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  Users,
  Layers,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import ExecutiveBoard from "@/components/ExecutiveBoard";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  pole: "Technique" | "IA & Data" | "Design & Com" | "Événementiel";
  image: string;
  tags: string[];
}

export default function MembersPage() {
  const { setIsJoinOpen } = useApp();
  const [activePole, setActivePole] = useState<string>("All");

  // --- TEAMS & PÔLES ---
  const teamMembers: TeamMember[] = [
    {
      id: "m1",
      name: "Équipe Dev Fullstack & Web",
      role: "Développement Web & Architecture Apps",
      pole: "Technique",
      image: "/images/webdev-4.jpg",
      tags: ["Next.js", "React", "TypeScript", "Node.js"],
    },
    {
      id: "m2",
      name: "Coaches & Formateurs C / Python",
      role: "Animation Bootcamps & Algorithmique",
      pole: "Technique",
      image: "/images/formation-3.jpg",
      tags: ["Langage C", "Python", "Algorithmes", "Pointeurs"],
    },
    {
      id: "m3",
      name: "Équipe Ateliers Alliance Française",
      role: "Intelligence Artificielle & Machine Learning",
      pole: "IA & Data",
      image: "/images/atelier-ai-3.jpg",
      tags: ["Computer Vision", "NLP", "PyTorch", "OpenCV"],
    },
    {
      id: "m4",
      name: "Équipe Design & Identité Visuelle",
      role: "UI/UX, Branding & Création Graphique",
      pole: "Design & Com",
      image: "/images/integration-4.jpg",
      tags: ["Figma", "Photoshop", "Motion Design", "Branding"],
    },
    {
      id: "m5",
      name: "Équipe Logistique & Immersion YouCode",
      role: "Coordination Visites & Relations Entreprises",
      pole: "Événementiel",
      image: "/images/youcode-3.jpg",
      tags: ["Sorties Tech", "Networking", "Visites Campus"],
    },
    {
      id: "m6",
      name: "Équipe Animation & Intégration",
      role: "Team Building, Accueil Promo & Vie de Club",
      pole: "Événementiel",
      image: "/images/integration-5.jpg",
      tags: ["Accueil Promo", "Team Building", "Esprit Club"],
    },
  ];

  const filteredMembers =
    activePole === "All"
      ? teamMembers
      : teamMembers.filter((m) => m.pole === activePole);

  return (
    <main className="flex-grow py-12 px-4 md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Hero Section */}
      <section className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-primary/15 via-secondary/15 to-purple-400/10 rounded-full blur-[120px] -z-10"></div>
        
        <span className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full text-primary font-label-sm text-xs font-bold shadow-sm border border-purple-100 mb-4 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-secondary" />
          <span>La Force et l&apos;Âme d&apos;ENIAC</span>
        </span>
        
        <h1 className="font-display-lg text-3xl sm:text-5xl md:text-6xl text-on-surface mb-4 font-extrabold tracking-tight">
          Les Membres & le <span className="gradient-text">Bureau Exécutif</span>
        </h1>
        
        <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Découvrez les étudiants engagés qui mènent la gouvernance, propulsent les ateliers d&apos;innovation, forment les promotions et font vibrer la passion tech au quotidien.
        </p>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-purple-100/80 shadow-sm hover:-translate-y-1 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-primary">5</div>
            <div className="text-xs text-on-surface-variant font-semibold mt-0.5">Membres du Bureau</div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-purple-100/80 shadow-sm hover:-translate-y-1 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-secondary">150+</div>
            <div className="text-xs text-on-surface-variant font-semibold mt-0.5">Membres Actifs</div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-purple-100/80 shadow-sm hover:-translate-y-1 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-tertiary">4</div>
            <div className="text-xs text-on-surface-variant font-semibold mt-0.5">Pôles d&apos;Activités</div>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-purple-100/80 shadow-sm hover:-translate-y-1 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">100%</div>
            <div className="text-xs text-on-surface-variant font-semibold mt-0.5">Passion & Pratique</div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 1. EXECUTIVE BOARD (Matching reference screenshot exactly)               */}
      {/* ========================================================================= */}
      <section className="mb-20">
        <ExecutiveBoard />
      </section>

      {/* ========================================================================= */}
      {/* 2. COMMUNITY BANNER                                                       */}
      {/* ========================================================================= */}
      <section className="mb-24">
        <div className="relative rounded-[2.5rem] overflow-hidden aspect-[21/9] md:aspect-[24/9] shadow-2xl border-2 border-white">
          <Image
            src="/images/integration-1.jpg"
            alt="Membres du Club ENIAC au complet"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div>
              <span className="bg-primary/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow">
                Promotion Actuelle
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold mt-2 tracking-tight">
                Une communauté unie par l&apos;apprentissage & l&apos;innovation
              </h2>
              <p className="text-xs md:text-sm text-white/80 max-w-xl mt-1 leading-relaxed">
                Plus de 150 étudiants réunis par la même envie d&apos;apprendre, de coder et de concevoir des projets innovants à impact réel.
              </p>
            </div>
            <div className="flex items-center gap-2.5 bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-white/20">
              <Users className="w-5 h-5 text-white" />
              <span className="font-extrabold text-sm">150+ Membres Actifs</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. PÔLES D'ACTIVITÉS & ÉQUIPES                                            */}
      {/* ========================================================================= */}
      <section className="mb-24">
        <div className="flex justify-between items-end mb-8 flex-wrap gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-2">
              <Layers className="w-3.5 h-3.5 text-secondary" />
              Structure Opérationnelle
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
              Pôles d&apos;Activités & Équipes
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
              Explorez les équipes spécialisées par domaine de compétence.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {["All", "Technique", "IA & Data", "Design & Com", "Événementiel"].map((pole) => (
              <button
                key={pole}
                onClick={() => setActivePole(pole)}
                className={`font-label-sm text-xs px-4 py-2 rounded-full transition-all font-bold ${
                  activePole === pole
                    ? "gradient-bg text-white shadow-md scale-105"
                    : "bg-white text-on-surface-variant hover:bg-surface-container border border-surface-container-highest"
                }`}
              >
                {pole === "All" ? "Tous les pôles" : pole}
              </button>
            ))}
          </div>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((team) => (
            <div
              key={team.id}
              className="bg-white rounded-3xl p-5 flex flex-col gap-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-purple-100/80 group hover:-translate-y-1"
            >
              <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-surface-container-highest">
                <Image
                  src={team.image}
                  alt={team.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="bg-primary/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    {team.pole}
                  </span>
                  <h4 className="font-extrabold text-sm sm:text-base mt-1.5 truncate">
                    {team.name}
                  </h4>
                </div>
              </div>

              <div className="flex flex-col justify-between flex-grow">
                <p className="text-xs text-on-surface-variant font-medium leading-relaxed mb-3">
                  {team.role}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-surface-container-highest">
                  {team.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="bg-purple-50 text-primary text-[10px] font-bold px-2 py-0.5 rounded-md border border-purple-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CTA JOIN COMMUNITY                                                     */}
      {/* ========================================================================= */}
      <section className="glass-panel rounded-[2.5rem] p-10 md:p-14 text-center relative overflow-hidden max-w-4xl mx-auto border border-primary/25 shadow-xl">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/20 rounded-full blur-[70px]"></div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary/20 rounded-full blur-[70px]"></div>

        <span className="relative z-10 inline-flex items-center gap-1.5 bg-white/90 px-4 py-1.5 rounded-full text-xs font-bold text-primary mb-3 shadow-sm border border-purple-100">
          <Sparkles className="w-3.5 h-3.5 text-secondary" />
          <span>Rejoignez l&apos;Aventure ENIAC</span>
        </span>

        <h2 className="font-headline-lg text-2xl md:text-3xl font-extrabold text-on-surface mb-3 relative z-10">
          Envie d&apos;intégrer l&apos;équipe & de développer vos compétences ?
        </h2>
        
        <p className="font-body-lg text-sm md:text-base text-on-surface-variant mb-6 max-w-lg mx-auto relative z-10 leading-relaxed">
          Les candidatures pour rejoindre les pôles techniques, IA, design et événementiel sont ouvertes. Venez bâtir vos projets avec nous !
        </p>
        
        <button
          onClick={() => setIsJoinOpen(true)}
          className="relative z-10 gradient-bg text-on-primary font-label-md px-8 py-3.5 rounded-full shadow-lg hover:scale-105 transition-all inline-flex items-center gap-2 font-extrabold"
        >
          <span>Rejoindre la communauté</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </section>
    </main>
  );
}
