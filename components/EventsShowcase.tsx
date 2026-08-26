"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Users,
  Camera,
  X,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowRight,
  ClipboardList,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export interface ClubEvent {
  id: string;
  title: string;
  type: string;
  category: "hackathons" | "ateliers" | "formations" | "visites" | "integration";
  location: string;
  attendees: string;
  mainImage: string;
  photosCount: number;
  gallery: string[];
}

export default function EventsShowcase() {
  const { showToast } = useApp();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [viewingGallery, setViewingGallery] = useState<ClubEvent | null>(null);
  const [registeringEvent, setRegisteringEvent] = useState<ClubEvent | null>(null);
  const [attendeeName, setAttendeeName] = useState("");
  const [attendeeEmail, setAttendeeEmail] = useState("");
  const [registered, setRegistered] = useState(false);

  const events: ClubEvent[] = [
    {
      id: "hackathon-webdev",
      title: "Hackathon Web\nDevelopment",
      type: "Compétition",
      category: "hackathons",
      location: "Campus Universitaire",
      attendees: "60+ Participants",
      mainImage: "/images/webdev-1.jpg",
      photosCount: 6,
      gallery: [
        "/images/webdev-1.jpg",
        "/images/webdev-2.jpg",
        "/images/webdev-3.jpg",
        "/images/webdev-4.jpg",
        "/images/webdev-5.jpg",
        "/images/webdev-6.jpg",
      ],
    },
    {
      id: "atelier-ai-alliance",
      title: "Atelier IA • Alliance\nFrançaise",
      type: "Atelier",
      category: "ateliers",
      location: "Alliance Française",
      attendees: "50+ Participants",
      mainImage: "/images/atelier-ai-5.jpg",
      photosCount: 6,
      gallery: [
        "/images/atelier-ai-5.jpg",
        "/images/atelier-ai-1.jpg",
        "/images/atelier-ai-2.jpg",
        "/images/atelier-ai-3.jpg",
        "/images/atelier-ai-6.jpg",
        "/images/atelier-ai-7.jpg",
      ],
    },
    {
      id: "visite-youcode",
      title: "Immersion Campus\nYouCode",
      type: "Visite",
      category: "visites",
      location: "YouCode Campus",
      attendees: "40+ Étudiants",
      mainImage: "/images/youcode-1.jpg",
      photosCount: 5,
      gallery: [
        "/images/youcode-1.jpg",
        "/images/youcode-2.jpg",
        "/images/youcode-3.jpg",
        "/images/youcode-4.jpg",
        "/images/youcode-5.jpg",
      ],
    },
    {
      id: "bootcamp-c-python",
      title: "Bootcamp C & Python",
      type: "Formation",
      category: "formations",
      location: "Labo Informatique",
      attendees: "80+ Étudiants",
      mainImage: "/images/formation-1.jpg",
      photosCount: 5,
      gallery: [
        "/images/formation-1.jpg",
        "/images/formation-2.jpg",
        "/images/formation-3.jpg",
        "/images/formation-4.jpg",
        "/images/formation-5.jpg",
      ],
    },
    {
      id: "journee-integration",
      title: "Journée d'Intégration",
      type: "Intégration",
      category: "integration",
      location: "Grand Amphi",
      attendees: "120+ Membres",
      mainImage: "/images/integration-1.jpg",
      photosCount: 5,
      gallery: [
        "/images/integration-1.jpg",
        "/images/integration-2.jpg",
        "/images/integration-3.jpg",
        "/images/integration-4.jpg",
        "/images/integration-5.jpg",
      ],
    },
  ];

  const filteredEvents =
    activeFilter === "all"
      ? events
      : events.filter((ev) => {
          if (activeFilter === "hackathons") return ev.category === "hackathons";
          if (activeFilter === "ateliers") return ev.category === "ateliers";
          if (activeFilter === "formations") return ev.category === "formations";
          if (activeFilter === "visites") return ev.category === "visites" || ev.category === "integration";
          return true;
        });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistered(true);
    showToast(`Inscription confirmée pour ${registeringEvent?.title.replace("\n", " ")} !`);
    setTimeout(() => {
      setRegistered(false);
      setRegisteringEvent(null);
      setAttendeeName("");
      setAttendeeEmail("");
    }, 2000);
  };

  return (
    <section className="w-full relative py-12 select-none" id="events">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl h-[550px] bg-gradient-to-tr from-purple-100/40 via-fuchsia-50/30 to-indigo-100/30 rounded-full blur-[130px] -z-10 pointer-events-none" />

      {/* Header matching screenshot */}
      <div className="max-w-container-max mx-auto px-4 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1435] leading-tight tracking-tight">
            Événements <br />
            <span className="gradient-text">ENIAC</span>
          </h2>
        </div>

        {/* Filter Pills matching reference */}
        <div className="flex flex-wrap items-center gap-2 bg-white/70 backdrop-blur-md p-1.5 rounded-full border border-purple-100 shadow-sm">
          {[
            { id: "all", label: "Tous" },
            { id: "hackathons", label: "Hackathons" },
            { id: "ateliers", label: "Ateliers IA" },
            { id: "formations", label: "Formations" },
            { id: "visites", label: "Visites" },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-extrabold transition-all duration-200 ${
                  isActive
                    ? "bg-[#7C3AED] text-white shadow-[0_4px_12px_rgba(124,58,237,0.35)] scale-105"
                    : "text-[#4B5563] hover:text-[#7C3AED] hover:bg-purple-50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Masonry / Grid of Event Cards matching reference */}
      <div className="max-w-container-max mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="group bg-white rounded-[2rem] p-4 sm:p-5 border border-purple-100 shadow-[0_8px_30px_-5px_rgba(123,34,222,0.06)] hover:shadow-[0_18px_40px_-8px_rgba(123,34,222,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Image Container with Badges */}
            <div className="relative w-full aspect-[16/11] rounded-[1.5rem] overflow-hidden bg-purple-50 mb-4 border border-purple-100/60 shadow-inner">
              <Image
                src={event.mainImage}
                alt={event.title.replace("\n", " ")}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Top-left category tag */}
              <div className="absolute top-3 left-3 z-10">
                <span className="bg-white/95 backdrop-blur-md text-[#1E1435] text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm border border-purple-100/80">
                  {event.type}
                </span>
              </div>

              {/* Bottom-right photo count pill */}
              <button
                type="button"
                onClick={() => setViewingGallery(event)}
                className="absolute bottom-3 right-3 z-10 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm border border-white/20 transition-all hover:scale-105"
              >
                <Camera className="w-3 h-3 text-purple-300" />
                <span>{event.photosCount} photos</span>
              </button>
            </div>

            {/* Event Info */}
            <div className="flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-[#1E1435] leading-snug tracking-tight mb-2 whitespace-pre-line group-hover:text-primary transition-colors">
                  {event.title}
                </h3>

                <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant font-medium mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>{event.location}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-secondary" />
                    <span>{event.attendees}</span>
                  </span>
                </div>
              </div>

              {/* Bottom Action Buttons matching reference */}
              <div className="flex items-center justify-between pt-3 border-t border-purple-100/70">
                <button
                  type="button"
                  onClick={() => setViewingGallery(event)}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded-full hover:bg-purple-50 text-[#1E1435] hover:text-[#7C3AED] text-xs font-bold transition-colors"
                >
                  <Camera className="w-3.5 h-3.5 text-purple-600" />
                  <span>Photos</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRegisteringEvent(event)}
                  className="py-1.5 px-3.5 rounded-full hover:bg-purple-50 text-[#1E1435] hover:text-[#7C3AED] text-xs font-bold transition-colors"
                >
                  <span>S&apos;inscrire</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* PHOTO GALLERY MODAL                                                       */}
      {/* ========================================================================= */}
      {viewingGallery && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-fadeIn"
          onClick={() => setViewingGallery(null)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-purple-100 relative animate-scaleUp max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-purple-100">
              <div>
                <span className="bg-purple-100 text-purple-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  {viewingGallery.type}
                </span>
                <h3 className="text-xl font-extrabold text-[#1E1435] mt-1">
                  {viewingGallery.title.replace("\n", " ")}
                </h3>
                <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                  📍 {viewingGallery.location} • {viewingGallery.gallery.length} photos
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewingGallery(null)}
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-black hover:text-white flex items-center justify-center transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Gallery Grid */}
            <div className="overflow-y-auto flex-grow grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pr-1 pb-2">
              {viewingGallery.gallery.map((photo, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-purple-50 group border border-purple-100 shadow-sm hover:shadow-md transition-all"
                >
                  <Image
                    src={photo}
                    alt="Photo événement"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Photo #{i + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* EVENT REGISTRATION MODAL                                                  */}
      {/* ========================================================================= */}
      {registeringEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setRegisteringEvent(null)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-purple-100 relative animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRegisteringEvent(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-surface-container hover:bg-black hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            {registered ? (
              <div className="py-8 text-center flex flex-col items-center gap-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 animate-bounce" />
                <h3 className="text-2xl font-extrabold text-[#1E1435]">Inscription Validée !</h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-medium">
                  Rendez-vous à <strong>{registeringEvent.location}</strong> pour <strong>{registeringEvent.title.replace("\n", " ")}</strong> !
                </p>
              </div>
            ) : (
              <>
                <span className="bg-purple-100 text-purple-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                  {registeringEvent.type}
                </span>

                <h3 className="text-xl font-extrabold text-[#1E1435] mb-1">
                  {registeringEvent.title.replace("\n", " ")}
                </h3>
                <p className="text-xs text-on-surface-variant font-medium mb-5">
                  📍 {registeringEvent.location} • 👥 {registeringEvent.attendees}
                </p>

                <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-extrabold text-[#1E1435] mb-1">
                      Nom et Prénom
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Yassir / Houmam"
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200/80 text-sm text-[#1E1435] focus:outline-none focus:border-purple-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-[#1E1435] mb-1">
                      Adresse Email Universitaire
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="etudiant@universite.ac.ma"
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200/80 text-sm text-[#1E1435] focus:outline-none focus:border-purple-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full gradient-bg text-white font-extrabold text-xs sm:text-sm shadow-md mt-2 hover:scale-[1.02] transition-transform"
                  >
                    Confirmer mon inscription
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
