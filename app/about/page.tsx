"use client";

import React from "react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import { Rocket, History, Megaphone, Lightbulb, Users2, Shield, HeartHandshake, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const { setIsJoinOpen } = useApp();

  return (
    <main className="flex-grow py-12">
      {/* Hero Section */}
      <section className="relative px-4 md:px-margin-desktop max-w-container-max mx-auto pb-16">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-10 w-48 h-48 bg-secondary/10 rounded-full blur-2xl -z-10"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <div className="inline-flex items-center gap-2 bg-surface-container-high text-primary font-label-sm text-label-sm px-4 py-1.5 rounded-full border border-primary/20">
              <Megaphone className="w-4 h-4 text-primary" />
              <span>Notre Histoire</span>
            </div>
            <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface max-w-2xl font-bold">
              Une Communauté d&apos;<span className="gradient-text">Innovation & de Partage</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
              Le club <strong>ENIAC</strong> est né de la volonté d&apos;étudiants passionnés d&apos;informatique de créer un écosystème d&apos;apprentissage pratique, bien au-delà des cours théoriques : ateliers IA, compétitions de code, projets d&apos;ingénierie et esprit d&apos;équipe.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setIsJoinOpen(true)}
                className="gradient-bg text-on-primary font-label-md px-8 py-3.5 rounded-full shadow-md hover:scale-105 transition-all font-bold inline-flex items-center gap-2"
              >
                <span>Rejoindre notre club</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative h-[380px] md:h-[460px] rounded-[2.5rem] overflow-hidden shadow-2xl group dotted-pattern p-3 border-2 border-white">
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
              <Image
                src="/images/integration-5.jpg"
                alt="Communauté étudiante du Club ENIAC"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="bg-primary/90 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Membres ENIAC en Action
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Bento Grid */}
      <section className="px-4 md:px-margin-desktop max-w-container-max mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Mission Card */}
          <div className="glass-card rounded-[2.5rem] p-8 md:col-span-8 flex flex-col justify-center relative overflow-hidden group border border-surface-container-highest">
            <div className="w-12 h-12 bg-primary-container text-on-primary rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <h2 className="font-headline-md text-2xl font-bold mb-3 text-on-surface">Notre Mission</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Donner à chaque étudiant les clés techniques et humaines pour exceller dans les métiers du numérique. Nous favorisons le &quot;Learning by Doing&quot; à travers des projets concrets, du peer-mentoring et un réseau d&apos;alumni actif.
            </p>
          </div>

          {/* Vision Image Card */}
          <div className="rounded-[2.5rem] md:col-span-4 min-h-[250px] relative overflow-hidden ambient-shadow border border-surface-container-highest group">
            <Image
              src="/images/webdev-3.jpg"
              alt="Compétition Web Dev ENIAC"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <span className="font-label-sm text-[11px] text-white/90 uppercase tracking-widest font-bold">Ambition</span>
              <h2 className="font-headline-md text-xl font-bold text-white mt-1">L&apos;Excellence Technique</h2>
            </div>
          </div>

          {/* How We Started */}
          <div className="glass-card rounded-[2.5rem] p-8 md:col-span-12 flex flex-col justify-center border border-surface-container-highest">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                <History className="w-5 h-5 text-secondary" />
              </div>
              <h2 className="font-headline-md text-2xl font-bold text-on-surface">Notre Parcours</h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-4xl leading-relaxed">
              Inspiré par le premier ordinateur électronique ENIAC, notre club a débuté comme un groupe d&apos;entraide en programmation. Aujourd&apos;hui, il compte plus de 150 membres actifs et organise des événements phares en partenariat avec des institutions réputées comme l&apos;Alliance Française et les campus d&apos;excellence comme YouCode.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 md:px-margin-desktop max-w-container-max mx-auto py-12">
        <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-12 font-bold">
          Nos Valeurs Fondamentales
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-surface p-8 rounded-3xl border border-surface-container-highest shadow-sm hover:shadow-md transition-all">
            <Lightbulb className="w-10 h-10 text-primary mb-4" />
            <h3 className="font-headline-md text-xl font-bold mb-2">Curiosité & Innovation</h3>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              Nous explorons les technologies émergentes : IA générative, architectures Cloud, Web3 et systèmes embarqués, sans crainte de tester et d&apos;échouer pour mieux réussir.
            </p>
          </div>

          <div className="bg-surface p-8 rounded-3xl border border-surface-container-highest shadow-sm hover:shadow-md transition-all">
            <Users2 className="w-10 h-10 text-secondary mb-4" />
            <h3 className="font-headline-md text-xl font-bold mb-2">Inclusion & Entraide</h3>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              Chaque membre, débutant ou confirmé, trouve sa place. Le partage de connaissances et l&apos;esprit d&apos;équipe sont au cœur de toutes nos activités.
            </p>
          </div>

          <div className="bg-surface p-8 rounded-3xl border border-surface-container-highest shadow-sm hover:shadow-md transition-all">
            <HeartHandshake className="w-10 h-10 text-tertiary mb-4" />
            <h3 className="font-headline-md text-xl font-bold mb-2">Impact Concret</h3>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              Nous créons des projets et applications qui répondent à de vrais besoins sur le campus et dans la communauté.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
