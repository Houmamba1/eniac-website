"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import { Menu, X, ShoppingCart, ArrowRight } from "lucide-react";

export default function Navbar() {
  const { cartCount, setIsCartOpen, setIsJoinOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Accueil", href: "#accueil" },
    { name: "À propos", href: "#about" },
    { name: "Membres", href: "#members" },
    { name: "Événements", href: "#events" },
    { name: "Test IT", href: "#assessment" },
    { name: "Galerie", href: "#gallery" },
    { name: "Boutique", href: "#products" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks.map((l) => l.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-surface/95 dark:bg-surface-dim/95 backdrop-blur-xl shadow-md border-b border-surface-container-highest py-2"
            : "bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md border-b border-surface-container-highest/50 py-3.5"
        }`}
      >
        <div className="flex justify-between items-center px-4 md:px-margin-desktop max-w-container-max mx-auto">
          {/* Logo */}
          <a
            href="#accueil"
            onClick={(e) => scrollToSection(e, "#accueil")}
            className="flex items-center gap-3.5 hover:scale-105 transition-transform duration-200"
          >
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="ENIAC Club Logo"
                width={64}
                height={64}
                className="object-contain w-full h-full filter drop-shadow-[0_4px_12px_rgba(124,58,237,0.3)]"
                priority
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

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`font-label-md text-sm transition-all duration-200 relative py-1 cursor-pointer ${
                    isActive
                      ? "text-primary font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full"
                      : "text-on-surface-variant hover:text-primary font-medium"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
              title="Panier"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-secondary text-white font-label-sm text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Join Button */}
            <button
              onClick={() => setIsJoinOpen(true)}
              className="hidden sm:flex items-center gap-2 gradient-bg text-on-primary font-label-md text-sm px-6 py-2.5 rounded-full hover:scale-105 hover:shadow-lg transition-all duration-200 active:scale-95 shadow-sm font-bold"
            >
              <span>Rejoindre</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-primary p-2 rounded-xl hover:bg-surface-variant transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface/98 backdrop-blur-2xl border-b border-surface-container-highest px-6 py-6 flex flex-col gap-3 animate-slideDown shadow-xl">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`font-label-md text-base py-2.5 px-3 rounded-xl transition-colors ${
                    isActive
                      ? "text-primary bg-primary/10 font-bold"
                      : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsJoinOpen(true);
              }}
              className="gradient-bg text-on-primary font-label-md text-sm px-6 py-3 rounded-full hover:scale-105 transition-all text-center mt-2 flex items-center justify-center gap-2 font-bold shadow"
            >
              <span>Rejoindre ENIAC</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
