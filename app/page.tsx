"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import TechTicker from "@/components/TechTicker";
import BoutiqueShowcase from "@/components/BoutiqueShowcase";
import ExecutiveBoard from "@/components/ExecutiveBoard";
import EventsShowcase from "@/components/EventsShowcase";
import MerchHeroBanner from "@/components/MerchHeroBanner";
import AssessmentHeroBanner from "@/components/AssessmentHeroBanner";
import SkillAssessment from "@/components/SkillAssessment";
import Product3DCard, { ProductItem } from "@/components/Product3DCard";
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Sparkles,
  FolderGit2,
  Users,
  Calendar,
  Building2,
  ShoppingBag,
  ShoppingCart,
  MapPin,
  Eye,
  X,
  Layers,
  CheckCircle2,
  PlusCircle,
  ArrowUpRight,
  Rocket,
  Lightbulb,
  HeartHandshake,
  Mail,
  Linkedin,
  Github,
  Send,
  Zap,
  Play,
  RotateCw,
  Box,
  Award,
  ShieldCheck,
  Check,
} from "lucide-react";

export default function LandingPage() {
  const { setIsJoinOpen, addToCart, setIsCartOpen, showToast } = useApp();

  // --- STATE ---
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [selectedPhotoPreview, setSelectedPhotoPreview] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [modalRotation, setModalRotation] = useState(0);

  const [eventFilter, setEventFilter] = useState("all");
  const [viewingGalleryEvent, setViewingGalleryEvent] = useState<any | null>(null);
  const [registeringEvent, setRegisteringEvent] = useState<any | null>(null);
  const [eventAttendeeName, setEventAttendeeName] = useState("");
  const [eventAttendeeEmail, setEventAttendeeEmail] = useState("");
  const [eventRegistered, setEventRegistered] = useState(false);

  const [projectCategory, setProjectCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [showSubmitProjectModal, setShowSubmitProjectModal] = useState(false);
  const [projectProposal, setProjectProposal] = useState({ title: "", description: "", tech: "" });

  const [memberPoleFilter, setMemberPoleFilter] = useState("All");

  const [productCategory, setProductCategory] = useState("all");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    "hoodie-eniac": "L",
    "tshirt-eniac": "M",
  });

  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);

  // --- AUTO-SCROLL PHOTO REEL DATA ---
  const scrollRow1 = [
    { src: "/images/integration-1.jpg", title: "Journée d'Intégration", tag: "Team Spirit" },
    { src: "/images/webdev-1.jpg", title: "Hackathon Web Dev", tag: "Sprint 48h" },
    { src: "/images/atelier-ai-5.jpg", title: "Atelier IA", tag: "Alliance Française" },
    { src: "/images/formation-1.jpg", title: "Bootcamp C & Python", tag: "Code Lab" },
    { src: "/images/youcode-1.jpg", title: "Immersion YouCode", tag: "Sortie Tech" },
    { src: "/images/webdev-3.jpg", title: "Développement en Équipe", tag: "Projets" },
    { src: "/images/integration-2.jpg", title: "Accueil Promotion", tag: "Promo 2026" },
  ];

  const scrollRow2 = [
    { src: "/images/webdev-7.jpg", title: "Prototypage & Challenge", tag: "Fullstack" },
    { src: "/images/atelier-ai-1.jpg", title: "Modèles de Vision & IA", tag: "Deep Learning" },
    { src: "/images/youcode-2.jpg", title: "Campus YouCode Connect", tag: "Networking" },
    { src: "/images/integration-5.jpg", title: "Esprit de Communauté", tag: "Entraide" },
    { src: "/images/formation-4.jpg", title: "Pratique du Langage C", tag: "Algorithmique" },
    { src: "/images/webdev-5.jpg", title: "Présentation des Projets", tag: "Pitch & Jury" },
    { src: "/images/atelier-ai-6.jpg", title: "Session Interactive IA", tag: "Machine Learning" },
  ];

  const clubGallery = [
    { src: "/images/integration-1.jpg", title: "Journée d'Intégration", category: "integration", categoryLabel: "Intégration" },
    { src: "/images/webdev-1.jpg", title: "Hackathon Web Dev", category: "competition", categoryLabel: "Hackathons" },
    { src: "/images/atelier-ai-5.jpg", title: "Atelier IA", category: "workshop", categoryLabel: "Ateliers IA" },
    { src: "/images/formation-1.jpg", title: "Bootcamp C & Python", category: "formation", categoryLabel: "Formations" },
    { src: "/images/youcode-1.jpg", title: "Campus YouCode", category: "visit", categoryLabel: "Visites" },
    { src: "/images/webdev-7.jpg", title: "Challenge Coding", category: "competition", categoryLabel: "Hackathons" },
    { src: "/images/integration-3.jpg", title: "Esprit d'Équipe", category: "integration", categoryLabel: "Intégration" },
    { src: "/images/formation-4.jpg", title: "Hands-on Code", category: "formation", categoryLabel: "Formations" },
  ];

  const filteredGallery =
    galleryFilter === "all"
      ? clubGallery
      : clubGallery.filter((item) => item.category === galleryFilter);

  const clubActivities = [
    {
      title: "Workshops",
      badge: "Ateliers",
      image: "/images/atelier-ai-5.jpg",
      icon: <Bot className="w-4 h-4 text-primary" />,
      desc: "Sessions pratiques & démos en direct en IA, Web et C/Python.",
      tags: ["IA & ML", "Python & C"],
    },
    {
      title: "Hackathons",
      badge: "Compétitions",
      image: "/images/webdev-1.jpg",
      icon: <Code2 className="w-4 h-4 text-secondary" />,
      desc: "Sprint, prototypage et déploiement de projets complets en 48h.",
      tags: ["Sprint 48h", "Fullstack"],
    },
    {
      title: "Networking",
      badge: "Partenariats",
      image: "/images/youcode-1.jpg",
      icon: <Building2 className="w-4 h-4 text-tertiary" />,
      desc: "Immersions tech (YouCode), échanges avec des alumni et mentors.",
      tags: ["YouCode", "Alliance Fr."],
    },
    {
      title: "Community",
      badge: "Vie de Club",
      image: "/images/integration-5.jpg",
      icon: <HeartHandshake className="w-4 h-4 text-primary" />,
      desc: "Un espace bienveillant pour apprendre, partager et grandir ensemble.",
      tags: ["Intégration", "Entraide"],
    },
  ];

  const clubEvents = [
    {
      id: "competition-webdev",
      title: "Hackathon Web Development",
      type: "Compétition",
      date: "Édition 2026",
      location: "Campus Universitaire",
      attendees: "60+ Participants",
      mainImage: "/images/webdev-1.jpg",
      gallery: [
        "/images/webdev-1.jpg", "/images/webdev-2.jpg", "/images/webdev-3.jpg",
        "/images/webdev-4.jpg", "/images/webdev-5.jpg", "/images/webdev-6.jpg",
      ],
      featured: true,
    },
    {
      id: "atelier-ai",
      title: "Atelier IA • Alliance Française",
      type: "Atelier",
      date: "Session Spéciale",
      location: "Alliance Française",
      attendees: "50+ Participants",
      mainImage: "/images/atelier-ai-5.jpg",
      gallery: [
        "/images/atelier-ai-5.jpg", "/images/atelier-ai-1.jpg", "/images/atelier-ai-2.jpg",
        "/images/atelier-ai-3.jpg", "/images/atelier-ai-6.jpg", "/images/atelier-ai-7.jpg",
      ],
      featured: true,
    },
    {
      id: "formation-c-python",
      title: "Bootcamp C & Python",
      type: "Formation",
      date: "Chaque Semaine",
      location: "Labo Informatique",
      attendees: "80+ Étudiants",
      mainImage: "/images/formation-1.jpg",
      gallery: [
        "/images/formation-1.jpg", "/images/formation-2.jpg", "/images/formation-3.jpg",
        "/images/formation-4.jpg", "/images/formation-5.jpg",
      ],
    },
    {
      id: "visite-youcode",
      title: "Immersion Campus YouCode",
      type: "Visite",
      date: "Sortie Pédagogique",
      location: "YouCode Campus",
      attendees: "40+ Étudiants",
      mainImage: "/images/youcode-1.jpg",
      gallery: [
        "/images/youcode-1.jpg", "/images/youcode-2.jpg", "/images/youcode-3.jpg",
        "/images/youcode-4.jpg", "/images/youcode-5.jpg",
      ],
    },
    {
      id: "journee-integration",
      title: "Journée d'Intégration",
      type: "Intégration",
      date: "Rentrée Club",
      location: "Grand Amphi",
      attendees: "120+ Membres",
      mainImage: "/images/integration-1.jpg",
      gallery: [
        "/images/integration-1.jpg", "/images/integration-2.jpg", "/images/integration-3.jpg",
        "/images/integration-4.jpg", "/images/integration-5.jpg",
      ],
    },
  ];

  const filteredEvents =
    eventFilter === "all"
      ? clubEvents
      : clubEvents.filter((ev) => ev.type.toLowerCase() === eventFilter.toLowerCase());

  const projects = [
    {
      id: "webdev-hackathon",
      title: "Apps Gagnantes Hackathon",
      category: "web",
      categoryLabel: "Web & Fullstack",
      description: "Plateformes SaaS développées en 48h (Next.js, Tailwind, Node.js).",
      tags: ["Next.js", "React", "Node.js"],
      image: "/images/webdev-2.jpg",
    },
    {
      id: "ai-vision-lab",
      title: "Modèles Vision & IA",
      category: "ai",
      categoryLabel: "IA & Data",
      description: "Systèmes de détection d'objets et agents intelligents créés à l'Alliance Française.",
      tags: ["Python", "OpenCV", "LLMs"],
      image: "/images/atelier-ai-1.jpg",
    },
    {
      id: "c-python-tools",
      title: "Utilitaires C & Scripts Python",
      category: "cpython",
      categoryLabel: "Systèmes",
      description: "Structures de données optimisées en C et outils automatisés en Python.",
      tags: ["Langage C", "Python", "Algorithmes"],
      image: "/images/formation-2.jpg",
    },
    {
      id: "youcode-hub",
      title: "Hub Collaboratif YouCode",
      category: "innovations",
      categoryLabel: "Innovations",
      description: "Plateforme d'échange de code et de projets étudiants open-source.",
      tags: ["GitHub", "APIs", "Open Source"],
      image: "/images/youcode-2.jpg",
    },
  ];

  const filteredProjects =
    projectCategory === "all"
      ? projects
      : projects.filter((p) => p.category === projectCategory);

  const bureauMembers = [
    {
      id: "meryem-semagazz",
      name: "Meryem Semagazz",
      role: "Présidente",
      title: "Présidente du Club",
      badge: "Présidence",
      image: "/images/members/meryem-semagazz-president.jpg",
      pole: "Bureau",
      bio: "Direction générale & Vision",
    },
    {
      id: "sara-adrabzz",
      name: "Sara Adrabzz",
      role: "Vice-Présidente",
      title: "Vice-Présidente",
      badge: "Vice-Présidence",
      image: "/images/members/sara-adrabzz-vp.jpg",
      pole: "Bureau",
      bio: "Projets & Partenariats",
    },
    {
      id: "sunduss-dehmani",
      name: "Sunduss Dehmani",
      role: "Secrétaire Générale",
      title: "Secrétaire Générale",
      badge: "Secrétariat",
      image: "/images/members/sunduss-dehmani-sg.jpg",
      pole: "Bureau",
      bio: "Administration & Coordination",
    },
    {
      id: "aya-fahim",
      name: "Aya Fahim",
      role: "Event Manager",
      title: "Event Manager",
      badge: "Événementiel",
      image: "/images/members/aya-fahim-event.jpg",
      pole: "Événementiel",
      bio: "Organisation & Hackathons",
    },
    {
      id: "houmam-elbadra",
      name: "El Badra Houmam",
      role: "Chef Média",
      title: "Chef Média & Com",
      badge: "Média & Design",
      image: "/images/members/houmam-elbadra-media.jpg",
      pole: "Média & Com",
      bio: "Direction Artistique & Réseaux",
    },
  ];

  const teamMembers = [
    { id: "m1", name: "Équipe Fullstack", role: "Web & Apps", pole: "Technique", image: "/images/webdev-4.jpg" },
    { id: "m2", name: "Coaches C/Python", role: "Bootcamps", pole: "Technique", image: "/images/formation-3.jpg" },
    { id: "m3", name: "Équipe IA", role: "Ateliers & Data", pole: "IA & Data", image: "/images/atelier-ai-3.jpg" },
    { id: "m4", name: "Équipe Design", role: "UI/UX & Branding", pole: "Design & Com", image: "/images/integration-4.jpg" },
    { id: "m5", name: "Équipe Visites", role: "YouCode & Partenaires", pole: "Événementiel", image: "/images/youcode-3.jpg" },
    { id: "m6", name: "Équipe Intégration", role: "Animation & Accueil", pole: "Événementiel", image: "/images/integration-5.jpg" },
  ];

  const filteredMembers =
    memberPoleFilter === "All"
      ? teamMembers
      : teamMembers.filter((m) => m.pole === memberPoleFilter);

  const products: ProductItem[] = [
    {
      id: "zip-up-hoodie-eniac",
      title: "Veste Zip-Up Officielle ENIAC",
      price: 250.0,
      currency: "MAD",
      category: "vetements",
      badge: "Produit Officiel ENIAC",
      description: "Veste zippée à capuche en coton lourd brossé (380 GSM). Face avant : 'Born To Code' en relief. Dos : Monogramme grand format ENIAC Club.",
      specs: ["100% Coton Lourd Bio 380 GSM", "Broderie relief & sérigraphie UV", "Zip métallique YKK renforcé", "Poches & doublure thermique"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      image: "/images/product-zipup-eniac.png",
      tagline: "Édition Limitée 2026",
    },
  ];

  const filteredProducts = products;

  // --- HANDLERS ---
  const handleEventRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEventRegistered(true);
    showToast(`Inscription confirmée pour ${registeringEvent?.title} !`);
    setTimeout(() => {
      setEventRegistered(false);
      setRegisteringEvent(null);
      setEventAttendeeName("");
      setEventAttendeeEmail("");
    }, 2000);
  };

  const handleProjectProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Proposition envoyée avec succès !");
    setShowSubmitProjectModal(false);
    setProjectProposal({ title: "", description: "", tech: "" });
  };

  const handleAddToCart = (product: any) => {
    const size = product.sizes ? selectedSizes[product.id] || product.sizes[0] : undefined;
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      size,
      image: product.image,
    });
    setIsCartOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    showToast("Message envoyé avec succès !");
    setTimeout(() => {
      setContactSent(false);
      setContactForm({ name: "", email: "", message: "" });
    }, 2500);
  };

  return (
    <main className="flex-grow pt-20">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (#accueil)                                               */}
      {/* ========================================================================= */}
      <section className="relative pt-6 md:pt-12 pb-16 px-4 md:px-margin-desktop max-w-container-max mx-auto overflow-hidden" id="accueil">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero */}
          <div className="lg:col-span-7 flex flex-col gap-6 z-10">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-on-surface leading-tight tracking-tight">
              Codez. Innovez. <br />
              <span className="gradient-text">Créez l&apos;Avenir.</span>
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-lg leading-relaxed">
              Le club étudiant d&apos;excellence : hackathons, ateliers IA, bootcamps C & Python et projets réels pour propulser votre profil d&apos;ingénieur.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => setIsJoinOpen(true)}
                className="gradient-bg text-on-primary text-sm sm:text-base px-7 py-3.5 rounded-full hover:scale-105 hover:shadow-lg transition-all shadow-md flex items-center gap-2 font-bold"
              >
                <span>Rejoindre ENIAC</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#events"
                className="border-2 border-primary/80 text-primary text-sm sm:text-base px-7 py-3.5 rounded-full hover:bg-primary/5 transition-all flex items-center gap-2 font-bold"
              >
                Événements
              </a>
            </div>
          </div>

          {/* Right Hero Visual with Floating Animated Badges */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-2 border-white group">
              <Image
                src="/images/integration-1.jpg"
                alt="ENIAC Club Promo"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white flex justify-between items-center">
                <span className="bg-primary/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow">
                  Promo ENIAC 2026
                </span>
                <span className="text-xs font-bold bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">
                  100% Pratique
                </span>
              </div>
            </div>

            {/* Floating Badge 1 */}
            <div className="absolute -top-4 -right-3 bg-white p-3 rounded-2xl shadow-xl border border-surface-container-highest animate-float z-20 hidden sm:flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-outline uppercase font-bold">Pôle IA</div>
                <div className="text-xs font-bold text-on-surface">Machine Learning</div>
              </div>
            </div>

            {/* Floating Badge 2 */}
            <div className="absolute -bottom-4 -left-3 bg-white p-3 rounded-2xl shadow-xl border border-surface-container-highest animate-float-delayed z-20 hidden sm:flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white font-bold">
                <Code2 className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-outline uppercase font-bold">Compétition</div>
                <div className="text-xs font-bold text-on-surface">Hackathons 48h</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Ticker */}
      <TechTicker />

      {/* ========================================================================= */}
      {/* 2. ABOUT ENIAC (#about) - 4 MINIMALIST ELEMENTS                           */}
      {/* ========================================================================= */}
      <section className="py-20 px-4 md:px-margin-desktop max-w-container-max mx-auto border-t border-surface-container-highest/60" id="about">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface">
            Le Nexus de l&apos;Innovation & du <span className="gradient-text">Code</span>
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant mt-2 max-w-xl mx-auto leading-relaxed">
            Nous réunissons les esprits curieux pour apprendre par la pratique. Nous repoussons les frontières par la collaboration, la créativité et le code.
          </p>
        </div>

        {/* 4 Clean Minimalist Elements with Real Photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {clubActivities.map((act, i) => (
            <div
              key={i}
              className="bg-surface rounded-3xl overflow-hidden border border-purple-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col group"
            >
              <div className="relative h-48 w-full overflow-hidden bg-surface-container">
                <Image
                  src={act.image}
                  alt={act.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#1E1435] mb-1.5">{act.title}</h3>
                  <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2.5 MERCH HERO SPOTLIGHT BANNER                                          */}
      {/* ========================================================================= */}
      <MerchHeroBanner />

      {/* ========================================================================= */}
      {/* 2.6 ASSESSMENT HERO SPOTLIGHT BANNER                                      */}
      {/* ========================================================================= */}
      <AssessmentHeroBanner />

      {/* ========================================================================= */}
      {/* 3. EXECUTIVE BOARD (#members)                                            */}
      {/* ========================================================================= */}
      <ExecutiveBoard />

      {/* ========================================================================= */}
      {/* AUTO-SCROLL PHOTO REEL (Continuous Infinite Photo Stream)                */}
      {/* ========================================================================= */}
      <section className="py-8 bg-surface-container-lowest/60 border-y border-surface-container-highest/60 overflow-hidden relative select-none">
        {/* Row 1: Left to Right Scroll */}
        <div className="animate-photo-scroll flex gap-5 py-2">
          {[...scrollRow1, ...scrollRow1].map((p, i) => (
            <div
              key={`r1-${i}`}
              onClick={() => setSelectedPhotoPreview(p.src)}
              className="relative w-64 sm:w-72 h-44 rounded-2xl overflow-hidden shrink-0 shadow-md group cursor-pointer border border-surface-container-highest hover:scale-105 transition-transform duration-300"
            >
              <Image src={p.src} alt={p.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>

        {/* Row 2: Right to Left Scroll */}
        <div className="animate-photo-scroll-reverse flex gap-5 py-2 mt-3">
          {[...scrollRow2, ...scrollRow2].map((p, i) => (
            <div
              key={`r2-${i}`}
              onClick={() => setSelectedPhotoPreview(p.src)}
              className="relative w-64 sm:w-72 h-44 rounded-2xl overflow-hidden shrink-0 shadow-md group cursor-pointer border border-surface-container-highest hover:scale-105 transition-transform duration-300"
            >
              <Image src={p.src} alt={p.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. ÉVÉNEMENTS (#events)                                                   */}
      {/* ========================================================================= */}
      <EventsShowcase />

      {/* ========================================================================= */}
      {/* 5. TEST DE NIVEAU (#assessment)                                           */}
      {/* ========================================================================= */}
      <SkillAssessment />



      {/* ========================================================================= */}
      {/* 6. GALERIE PHOTOS (#gallery)                                              */}
      {/* ========================================================================= */}
      <section className="py-20 px-4 md:px-margin-desktop max-w-container-max mx-auto border-t border-surface-container-highest/60" id="gallery">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface">
              Galerie <span className="gradient-text">Photos</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "Toutes" },
              { id: "integration", label: "Intégration" },
              { id: "competition", label: "Hackathons" },
              { id: "workshop", label: "Ateliers IA" },
              { id: "formation", label: "Formations" },
              { id: "visit", label: "Visites" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setGalleryFilter(f.id)}
                className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all ${
                  galleryFilter === f.id
                    ? "gradient-bg text-white shadow"
                    : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredGallery.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedPhotoPreview(item.src)}
              className="group relative rounded-2xl overflow-hidden bg-surface-container aspect-[4/3] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-surface-container-highest cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
              <div className="absolute bottom-2.5 left-3 right-3 text-white">
                <span className="text-[9px] font-bold uppercase text-primary-fixed block">{item.categoryLabel}</span>
                <div className="font-bold text-xs truncate">{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 7. BOUTIQUE (#products) - OFFICIAL MERCH SHOWCASE                         */}
      {/* ========================================================================= */}
      <section className="py-20 px-4 md:px-margin-desktop max-w-container-max mx-auto border-t border-surface-container-highest/60 relative" id="products">
        <BoutiqueShowcase />
      </section>

      {/* ========================================================================= */}
      {/* 8. REJOINDRE & CONTACT (#join)                                            */}
      {/* ========================================================================= */}
      <section className="py-20 px-4 md:px-margin-desktop max-w-container-max mx-auto border-t border-surface-container-highest/60" id="join">
        <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 sm:p-12 border border-surface-container-highest shadow-xl max-w-4xl mx-auto relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold uppercase text-primary tracking-wider">Contact & Inscription</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
                Rejoignez l&apos;Aventure <span className="gradient-text">ENIAC</span>
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                Prêt à coder avec nous ? Envoyez votre candidature ou posez-nous vos questions.
              </p>
              <div className="mt-6 space-y-2 text-xs font-bold text-on-surface-variant">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> contact@eniac-club.org</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-secondary" /> Campus Universitaire</div>
              </div>
            </div>

            <div className="bg-surface p-6 rounded-2xl border border-surface-container-highest">
              {contactSent ? (
                <div className="py-8 text-center flex flex-col items-center gap-2">
                  <CheckCircle2 className="w-10 h-10 text-primary animate-bounce" />
                  <h4 className="font-bold text-base text-on-surface">Message envoyé !</h4>
                  <p className="text-xs text-on-surface-variant">Nous vous répondrons très vite.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Votre Nom & Prénom"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary text-xs"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email universitaire"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary text-xs"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Votre message / Pôle souhaité"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary text-xs"
                  ></textarea>
                  <button
                    type="submit"
                    className="py-3 rounded-full gradient-bg text-on-primary text-xs font-bold shadow hover:scale-102 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Envoyer</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* MODALS                                                                    */}
      {/* ========================================================================= */}

      {/* Direct Photo Lightbox Modal */}
      {selectedPhotoPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedPhotoPreview(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh] w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <button
              onClick={() => setSelectedPhotoPreview(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <Image src={selectedPhotoPreview} alt="Aperçu Photo ENIAC" fill className="object-contain" />
          </div>
        </div>
      )}

      {/* Photo Gallery Modal */}
      {viewingGalleryEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl max-h-[85vh] bg-surface rounded-3xl p-6 ambient-shadow border border-surface-container-highest flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-surface-container-highest">
              <div>
                <h3 className="text-lg font-bold text-on-surface">{viewingGalleryEvent.title}</h3>
                <p className="text-xs text-on-surface-variant">📍 {viewingGalleryEvent.location} • {viewingGalleryEvent.gallery.length} photos</p>
              </div>
              <button onClick={() => setViewingGalleryEvent(null)} className="p-2 text-on-surface-variant hover:text-primary rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto flex-grow grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pb-2">
              {viewingGalleryEvent.gallery.map((photo: string, i: number) => (
                <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-container group">
                  <Image src={photo} alt="Photo" fill className="object-cover group-hover:scale-105 transition-transform" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Event Registration Modal */}
      {registeringEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-surface rounded-3xl p-6 ambient-shadow border border-surface-container-highest flex flex-col gap-4">
            <button onClick={() => setRegisteringEvent(null)} className="absolute top-5 right-5 text-on-surface-variant hover:text-primary">
              <X className="w-5 h-5" />
            </button>
            {eventRegistered ? (
              <div className="py-6 text-center flex flex-col items-center gap-2">
                <CheckCircle2 className="w-12 h-12 text-primary animate-bounce" />
                <h4 className="text-lg font-bold text-on-surface">Inscription Validée !</h4>
              </div>
            ) : (
              <>
                <div>
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">{registeringEvent.type}</span>
                  <h3 className="text-lg font-bold text-on-surface mt-1">{registeringEvent.title}</h3>
                </div>
                <form onSubmit={handleEventRegisterSubmit} className="flex flex-col gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nom & Prénom"
                    value={eventAttendeeName}
                    onChange={(e) => setEventAttendeeName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface text-xs focus:border-primary"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email universitaire"
                    value={eventAttendeeEmail}
                    onChange={(e) => setEventAttendeeEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface text-xs focus:border-primary"
                  />
                  <button type="submit" className="py-3 rounded-full gradient-bg text-on-primary text-xs font-bold shadow">
                    Valider l&apos;inscription
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl bg-surface rounded-3xl p-6 ambient-shadow border border-surface-container-highest flex flex-col gap-4">
            <button onClick={() => setSelectedProject(null)} className="absolute top-5 right-5 text-on-surface-variant hover:text-primary">
              <X className="w-6 h-6" />
            </button>
            <div className="relative h-56 rounded-xl overflow-hidden">
              <Image src={selectedProject.image} alt={selectedProject.title} fill className="object-cover" />
            </div>
            <h3 className="text-xl font-bold text-on-surface">{selectedProject.title}</h3>
            <p className="text-xs text-on-surface-variant">{selectedProject.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {selectedProject.tags.map((t: string) => (
                <span key={t} className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">{t}</span>
              ))}
            </div>
            <button onClick={() => setSelectedProject(null)} className="py-2.5 rounded-full gradient-bg text-on-primary text-xs font-bold">
              Fermer
            </button>
          </div>
        </div>
      )}

      {/* Submit Project Modal */}
      {showSubmitProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-surface rounded-3xl p-6 ambient-shadow border border-surface-container-highest flex flex-col gap-4">
            <button onClick={() => setShowSubmitProjectModal(false)} className="absolute top-5 right-5 text-on-surface-variant hover:text-primary">
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-lg font-bold text-on-surface">Proposer un projet</h3>
            <form onSubmit={handleProjectProposalSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                required
                placeholder="Nom du projet"
                value={projectProposal.title}
                onChange={(e) => setProjectProposal({ ...projectProposal, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface text-xs"
              />
              <input
                type="text"
                required
                placeholder="Stack (Next.js, Python...)"
                value={projectProposal.tech}
                onChange={(e) => setProjectProposal({ ...projectProposal, tech: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface text-xs"
              />
              <textarea
                rows={3}
                required
                placeholder="Court résumé du projet"
                value={projectProposal.description}
                onChange={(e) => setProjectProposal({ ...projectProposal, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle border border-outline-variant/30 text-on-surface text-xs"
              ></textarea>
              <button type="submit" className="py-3 rounded-full gradient-bg text-on-primary text-xs font-bold shadow">
                Soumettre
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3D Product Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-2xl w-full overflow-hidden shadow-2xl border border-purple-100 relative animate-scaleUp flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow text-on-surface hover:bg-black hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left 3D Stage with Interactive Rotation */}
            <div className="md:w-1/2 bg-gradient-to-b from-purple-100/60 via-surface-container to-white p-6 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-md text-primary text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm border border-purple-100">
                  {quickViewProduct.badge}
                </span>
              </div>

              {/* 3D Rotating Product Image */}
              <div
                className="relative w-48 h-48 sm:w-56 sm:h-56 my-4 transition-transform duration-300 preserve-3d"
                style={{
                  transform: `rotateY(${modalRotation}deg)`,
                }}
              >
                <Image
                  src={quickViewProduct.image}
                  alt={quickViewProduct.title}
                  fill
                  className="object-contain drop-shadow-[0_20px_25px_rgba(123,34,222,0.3)]"
                />
              </div>

              {/* 3D Rotation Controls */}
              <div className="flex items-center gap-2 mt-2 bg-white/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-purple-100 shadow-sm z-20">
                <button
                  type="button"
                  onClick={() => setModalRotation((prev) => prev - 45)}
                  className="p-1 text-on-surface hover:text-primary rounded-md transition-colors"
                  title="Tourner à gauche"
                >
                  <RotateCw className="w-3.5 h-3.5 rotate-180" />
                </button>
                <span className="text-[10px] font-extrabold text-primary uppercase tracking-wider">
                  Vue 360° : {modalRotation % 360}°
                </span>
                <button
                  type="button"
                  onClick={() => setModalRotation((prev) => prev + 45)}
                  className="p-1 text-on-surface hover:text-primary rounded-md transition-colors"
                  title="Tourner à droite"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Product Specs & Add Action */}
            <div className="md:w-1/2 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex justify-between items-start mb-2 gap-2">
                  <h3 className="font-extrabold text-xl text-[#1E1435]">
                    {quickViewProduct.title}
                  </h3>
                </div>

                <div className="text-2xl font-extrabold gradient-text mb-4">
                  {quickViewProduct.price.toFixed(0)} {quickViewProduct.currency}
                </div>

                <p className="text-xs text-on-surface-variant font-medium leading-relaxed mb-5">
                  {quickViewProduct.description}
                </p>

                {/* Specs List */}
                {quickViewProduct.specs && (
                  <div className="mb-5">
                    <h4 className="font-extrabold text-xs text-[#1E1435] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-primary" />
                      <span>Fiche Technique 3D</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {quickViewProduct.specs.map((spec, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-on-surface-variant">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Size Selector in Modal */}
                {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
                  <div className="mb-6">
                    <span className="text-xs font-extrabold text-[#1E1435] block mb-2">
                      Sélectionnez votre taille :
                    </span>
                    <div className="flex gap-2">
                      {quickViewProduct.sizes.map((s) => {
                        const isSelected =
                          (selectedSizes[quickViewProduct.id] ||
                            quickViewProduct.sizes![0]) === s;
                        return (
                          <button
                            key={s}
                            type="button"
                            onClick={() =>
                              setSelectedSizes({
                                ...selectedSizes,
                                [quickViewProduct.id]: s,
                              })
                            }
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                              isSelected
                                ? "gradient-bg text-white shadow-md scale-105"
                                : "bg-surface-container text-on-surface-variant hover:border-primary border border-purple-100"
                            }`}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  handleAddToCart(quickViewProduct);
                  setQuickViewProduct(null);
                }}
                className="w-full py-3.5 rounded-2xl font-extrabold text-xs sm:text-sm gradient-bg text-white shadow-lg hover:scale-102 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Ajouter à ma commande</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
