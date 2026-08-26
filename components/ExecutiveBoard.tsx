"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Mail,
  Linkedin,
  Github,
  Sparkles,
  Crown,
  Shield,
  Layers,
  Calendar,
  Palette,
  ExternalLink,
  X,
  Code2,
} from "lucide-react";

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  bio: string;
  image: string;
  icon: React.ReactNode;
  email: string;
  linkedin?: string;
  github?: string;
}

export default function ExecutiveBoard() {
  const [selectedMember, setSelectedMember] = useState<BoardMember | null>(null);

  const boardMembers: BoardMember[] = [
    {
      id: "meryem-semagazz",
      name: "Meryem\nSemagazz",
      role: "Présidente",
      badge: "PRÉSIDENCE",
      bio: "Direction générale & Vision",
      image: "/images/members/meryem-semagazz-president.jpg",
      icon: <Code2 className="w-3.5 h-3.5 text-purple-600" />,
      email: "president@eniac-club.org",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      id: "sara-adrabzz",
      name: "Sara\nAdrabzz",
      role: "Vice-Présidente",
      badge: "VICE-PRÉSIDENCE",
      bio: "Projets & Partenariats",
      image: "/images/members/sara-adrabzz-vp.jpg",
      icon: <Sparkles className="w-3.5 h-3.5 text-purple-600" />,
      email: "vice-president@eniac-club.org",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      id: "houmam-elbadra",
      name: "El Badra\nHoumam",
      role: "Chef Média",
      badge: "MÉDIA & DESIGN",
      bio: "Direction Artistique & Réseaux",
      image: "/images/members/houmam-elbadra-media.jpg",
      icon: <Palette className="w-3.5 h-3.5 text-purple-600" />,
      email: "media@eniac-club.org",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      id: "sunduss-dehmani",
      name: "Sunduss\nDehmani",
      role: "Secrétaire Générale",
      badge: "SECRÉTARIAT",
      bio: "Administration & Coordination",
      image: "/images/members/sunduss-dehmani-sg.jpg",
      icon: <Layers className="w-3.5 h-3.5 text-purple-600" />,
      email: "sg@eniac-club.org",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      id: "aya-fahim",
      name: "Aya\nFahim",
      role: "Event Manager",
      badge: "ÉVÉNEMENTIEL",
      bio: "Organisation & Hackathons",
      image: "/images/members/aya-fahim-event.jpg",
      icon: <Calendar className="w-3.5 h-3.5 text-purple-600" />,
      email: "events@eniac-club.org",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  ];

  return (
    <section className="w-full relative py-8 select-none" id="members">
      {/* Background Soft Purple Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[550px] bg-gradient-to-tr from-purple-200/30 via-fuchsia-100/25 to-indigo-100/20 rounded-full blur-[140px] -z-10 pointer-events-none" />

      {/* Header matching screenshot */}
      <div className="text-center mb-16 max-w-2xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1435] tracking-tight">
          Executive <span className="gradient-text">Board ENIAC</span>
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant mt-3 leading-relaxed">
          Les étudiants visionnaires qui dirigent les initiatives, animent les pôles et catalysent les talents du club.
        </p>
      </div>

      {/* 5 Distinct Portrait Cards matching screenshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-7 max-w-container-max mx-auto px-4">
        {boardMembers.map((member) => (
          <div
            key={member.id}
            onClick={() => setSelectedMember(member)}
            className="group relative bg-white rounded-[2.5rem] p-5 sm:p-6 border border-purple-100 shadow-[0_10px_35px_-8px_rgba(123,34,222,0.08)] hover:shadow-[0_20px_50px_-10px_rgba(123,34,222,0.2)] hover:-translate-y-2.5 transition-all duration-400 flex flex-col justify-between cursor-pointer overflow-hidden"
          >
            {/* Top Accent Gradient Line on Hover */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* 2. Portrait Image Frame */}
            <div className="relative w-full aspect-[4/5] rounded-[1.8rem] overflow-hidden bg-gradient-to-b from-purple-50/80 via-surface-container/70 to-white mb-5 flex items-center justify-center p-1 border border-purple-100/60 shadow-inner">
              <Image
                src={member.image}
                alt={member.name.replace("\n", " ")}
                fill
                className="object-contain p-1 group-hover:scale-105 transition-transform duration-500 ease-out"
                priority
              />
            </div>

            {/* 3. Member Info (Name, Role, Bio) */}
            <div className="text-center flex flex-col flex-grow justify-between">
              <div>
                <h3 className="font-extrabold text-lg sm:text-xl text-[#1E1435] leading-snug tracking-tight whitespace-pre-line group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs font-bold text-[#7C3AED] mt-1.5 mb-1.5">
                  {member.role}
                </p>
                <p className="text-[11px] sm:text-xs text-on-surface-variant font-medium leading-relaxed mb-4">
                  {member.bio}
                </p>
              </div>

              {/* 4. Bottom 3 Circular Interactive Icon Buttons */}
              <div className="flex items-center justify-center gap-2.5 pt-3 border-t border-purple-100/60">
                <a
                  href={`mailto:${member.email}`}
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 rounded-full bg-purple-50 hover:bg-[#7C3AED] hover:text-white text-purple-600 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110 border border-purple-100/80"
                  title="Envoyer un email"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
                <a
                  href={member.linkedin || "#"}
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-purple-50 hover:bg-[#0A66C2] hover:text-white text-purple-600 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110 border border-purple-100/80"
                  title="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href={member.github || "#"}
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-purple-50 hover:bg-black hover:text-white text-purple-600 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110 border border-purple-100/80"
                  title="GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Profile Details Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-lg w-full overflow-hidden shadow-2xl border border-purple-100 relative animate-scaleUp p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-surface-container hover:bg-black hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="relative w-40 h-48 rounded-2xl overflow-hidden bg-purple-50 mb-4 border border-purple-100">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name.replace("\n", " ")}
                  fill
                  className="object-contain p-2"
                />
              </div>

              <span className="bg-purple-100 text-purple-700 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                {selectedMember.badge}
              </span>

              <h3 className="text-2xl font-extrabold text-[#1E1435]">
                {selectedMember.name.replace("\n", " ")}
              </h3>
              <p className="text-sm font-bold text-[#7C3AED] mb-3">
                {selectedMember.role}
              </p>
              <p className="text-xs sm:text-sm text-on-surface-variant font-medium max-w-sm mb-6">
                {selectedMember.bio} • Membre du Bureau Exécutif ENIAC pour l&apos;année universitaire en cours.
              </p>

              <a
                href={`mailto:${selectedMember.email}`}
                className="w-full py-3.5 rounded-full gradient-bg text-white font-extrabold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              >
                <Mail className="w-4 h-4" />
                <span>Contacter ({selectedMember.email})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
