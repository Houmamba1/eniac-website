"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, PlusCircle, Sparkles, CheckCircle2, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface Project {
  id: string;
  title: string;
  category: "Web & Fullstack" | "Intelligence Artificielle" | "Systèmes & C/Python" | "Innovations";
  description: string;
  tags: string[];
  image: string;
  featured?: boolean;
}

export default function ProjectsPage() {
  const { showToast } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("Tous les projets");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [projectProposal, setProjectProposal] = useState({ title: "", description: "", tech: "" });

  const projects: Project[] = [
    {
      id: "webdev-hackathon",
      title: "Solutions Gagnantes du Hackathon Web Dev",
      category: "Web & Fullstack",
      description:
        "Applications et plateformes web modernes développées lors de notre compétition annuelle de développement web. Technologies Next.js, React, Tailwind CSS, bases de données relationnelles et APIs REST sécurisées.",
      tags: ["Next.js", "React", "TailwindCSS", "Node.js"],
      image: "/images/webdev-2.jpg",
      featured: true,
    },
    {
      id: "ai-vision-lab",
      title: "Modèles d'IA & Vision par Ordinateur",
      category: "Intelligence Artificielle",
      description:
        "Projets d'initiation et de prototypage d'IA présentés lors de l'Atelier Alliance Française : reconnaissance d'images, agents conversationnels intelligents et exploitation de LLMs.",
      tags: ["Python", "TensorFlow", "OpenCV", "LLMs"],
      image: "/images/atelier-ai-1.jpg",
      featured: true,
    },
    {
      id: "c-python-tools",
      title: "Suite d'Utilitaires Algorithmiques C & Python",
      category: "Systèmes & C/Python",
      description:
        "Banque d'algorithmes de tri, de manipulation de structures de données, d'optimisation de mémoire en C et de scripts d'automatisation en Python conçus par les étudiants lors des bootcamps.",
      tags: ["Langage C", "Python", "Algorithmique", "Data Structures"],
      image: "/images/formation-2.jpg",
    },
    {
      id: "youcode-hub",
      title: "YouCode Campus Connect & Exchange",
      category: "Innovations",
      description:
        "Projet collaboratif initié suite à notre visite pédagogique YouCode visant à faciliter les échanges de projets open source et de ressources pédagogiques entre étudiants.",
      tags: ["Git & GitHub", "API Integration", "Collaboration"],
      image: "/images/youcode-2.jpg",
    },
  ];

  const filteredProjects =
    activeCategory === "Tous les projets"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Proposition de projet soumise au comité technique d'ENIAC !");
    setShowSubmitModal(false);
    setProjectProposal({ title: "", description: "", tech: "" });
  };

  return (
    <main className="flex-grow pb-24">
      {/* Hero Section */}
      <section className="px-4 md:px-margin-desktop pt-12 md:pt-16 max-w-container-max mx-auto w-full text-center">
        <span className="inline-flex items-center gap-2 bg-surface-container-high text-primary font-label-sm text-label-sm px-4 py-1.5 rounded-full border border-primary/20 mb-4">
          <Sparkles className="w-4 h-4 text-secondary" />
          <span>Créativité & Réalisations</span>
        </span>
        <h1 className="font-display-lg text-display-lg text-on-surface mb-4 font-bold">
          Les Projets Conçus par les <span className="gradient-text">Étudiants ENIAC</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-8">
          Explorez les réalisations techniques concrètes développées lors de nos hackathons, bootcamps de formation et ateliers pratiques.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {["Tous les projets", "Web & Fullstack", "Intelligence Artificielle", "Systèmes & C/Python", "Innovations"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-label-md text-xs md:text-sm font-bold transition-all duration-200 ${
                activeCategory === cat
                  ? "gradient-bg text-white shadow-md scale-105"
                  : "bg-surface-container-low text-on-surface hover:bg-surface-container border border-surface-container-highest"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 md:px-margin-desktop max-w-container-max mx-auto w-full mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-surface-container-lowest rounded-3xl ambient-shadow border border-surface-container-highest overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="h-64 w-full relative overflow-hidden bg-surface-container-high">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-black/60 text-white font-label-sm text-[11px] shadow-sm backdrop-blur-md font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3 gap-2">
                  <h2 className="font-headline-md text-xl font-bold text-on-surface">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="w-6 h-6 text-primary flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
                <p className="font-body-md text-sm text-on-surface-variant mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <button
                  onClick={() => setSelectedProject(project)}
                  className="self-start px-6 py-2.5 rounded-full border-2 border-primary text-primary font-bold text-xs hover:bg-primary/5 transition-colors"
                >
                  Voir les détails du projet
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Submit CTA Section */}
      <section className="px-4 md:px-margin-desktop max-w-container-max mx-auto w-full mt-16">
        <div className="glass-panel rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 ambient-shadow border border-primary/20 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="text-center md:text-left max-w-lg">
            <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-on-surface mb-2">Vous avez une idée de projet ?</h2>
            <p className="font-body-lg text-sm md:text-base text-on-surface-variant">
              Proposez votre projet au club ENIAC et trouvez des coéquipiers passionnés pour le coder et le concrétiser.
            </p>
          </div>
          <div>
            <button
              onClick={() => setShowSubmitModal(true)}
              className="gradient-bg text-on-primary font-label-md px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-all flex items-center gap-2 font-bold"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Soumettre un projet</span>
            </button>
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-surface rounded-[2.5rem] p-6 md:p-8 ambient-shadow border border-surface-container-highest flex flex-col gap-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-md">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="bg-primary/10 text-primary font-bold text-xs px-3 py-1 rounded-full">
                {selectedProject.category}
              </span>
              <h2 className="font-headline-md text-2xl font-bold text-on-surface mt-2">
                {selectedProject.title}
              </h2>
            </div>
            <p className="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed">
              {selectedProject.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-surface-container-high text-primary font-bold text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => setSelectedProject(null)}
              className="py-3 rounded-full gradient-bg text-on-primary font-bold text-sm"
            >
              Fermer l&apos;aperçu
            </button>
          </div>
        </div>
      )}

      {/* Submit Proposal Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-surface rounded-[2rem] p-8 ambient-shadow border border-surface-container-highest flex flex-col gap-6">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="absolute top-6 right-6 p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="font-headline-md text-2xl font-bold text-on-surface">Proposer un Projet</h2>
            <form onSubmit={handleProposalSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block font-label-md text-xs font-bold text-on-surface mb-1">Nom du projet</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Système IA de recommandation"
                  value={projectProposal.title}
                  onChange={(e) => setProjectProposal({ ...projectProposal, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary text-sm"
                />
              </div>
              <div>
                <label className="block font-label-md text-xs font-bold text-on-surface mb-1">Technologies prévues</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Next.js, Python, OpenCV, FastAPI"
                  value={projectProposal.tech}
                  onChange={(e) => setProjectProposal({ ...projectProposal, tech: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary text-sm"
                />
              </div>
              <div>
                <label className="block font-label-md text-xs font-bold text-on-surface mb-1">Description & Objectifs</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Décrivez en quelques lignes l'objectif et les fonctionnalités..."
                  value={projectProposal.description}
                  onChange={(e) => setProjectProposal({ ...projectProposal, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary text-sm"
                ></textarea>
              </div>
              <button
                type="submit"
                className="py-3.5 rounded-full gradient-bg text-on-primary font-bold text-sm shadow-md mt-2"
              >
                Envoyer la proposition
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
