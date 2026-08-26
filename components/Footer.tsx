"use client";

import React from "react";
import Image from "next/image";
import { Mail, Instagram, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-surface-container-low dark:bg-surface-dim w-full py-16 border-t border-surface-container-highest">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 px-4 md:px-margin-desktop max-w-container-max mx-auto">
        {/* Column 1: Brand */}
        <div className="flex flex-col gap-4 md:col-span-2">
          <a
            href="#accueil"
            onClick={(e) => scrollToSection(e, "#accueil")}
            className="flex items-center gap-3.5 hover:opacity-90 transition-opacity w-max"
          >
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="ENIAC Logo"
                width={64}
                height={64}
                className="object-contain w-full h-full filter drop-shadow-[0_4px_12px_rgba(124,58,237,0.3)]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-headline-md text-2xl sm:text-[1.7rem] font-extrabold tracking-tight text-primary leading-none">
                ENIAC
              </span>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-outline mt-0.5 tracking-widest uppercase">
                IT & Innovation Club
              </span>
            </div>
          </a>
          <p className="font-body-md text-sm text-on-surface-variant max-w-md leading-relaxed">
            Le club informatique et d&apos;innovation d&apos;excellence. Nous réunissons les passionnés de technologie autour d&apos;ateliers pratiques, de hackathons, de projets concrets et de visites d&apos;entreprises.
          </p>
          <div className="flex gap-3 mt-2">
            <a
              href="mailto:contact@eniac-club.org"
              className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Landing */}
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-xs text-on-surface font-bold uppercase tracking-wider">
            Navigation Rapide
          </h4>
          <nav className="flex flex-col gap-2">
            <a
              href="#accueil"
              onClick={(e) => scrollToSection(e, "#accueil")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              Accueil
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, "#about")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              À propos
            </a>
            <a
              href="#events"
              onClick={(e) => scrollToSection(e, "#events")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              Événements & Ateliers
            </a>
            <a
              href="#assessment"
              onClick={(e) => scrollToSection(e, "#assessment")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              Test de Niveau IT
            </a>
            <a
              href="#members"
              onClick={(e) => scrollToSection(e, "#members")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              Membres & Bureau
            </a>
          </nav>
        </div>

        {/* Column 3: Activités & Boutique */}
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-xs text-on-surface font-bold uppercase tracking-wider">
            Sections Clés
          </h4>
          <nav className="flex flex-col gap-2">
            <a
              href="#gallery"
              onClick={(e) => scrollToSection(e, "#gallery")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              Galerie Photos Club
            </a>
            <a
              href="#products"
              onClick={(e) => scrollToSection(e, "#products")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              Boutique Officielle ENIAC
            </a>
            <a
              href="#join"
              onClick={(e) => scrollToSection(e, "#join")}
              className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors hover:translate-x-1 duration-200 w-max"
            >
              Rejoindre / Contact
            </a>
          </nav>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-surface-container-highest px-4 md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <p className="font-body-md text-xs text-on-surface-variant">
          © {new Date().getFullYear()} ENIAC IT & Innovation Student Club. Tous droits réservés.
        </p>
        <p className="text-xs text-outline">
          Conçu avec passion par et pour les membres d&apos;ENIAC 🚀
        </p>
      </div>
    </footer>
  );
}
