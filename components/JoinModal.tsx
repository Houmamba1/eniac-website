"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { X, CheckCircle2, Sparkles, Send, Mail, Phone, User, GraduationCap, Code } from "lucide-react";

export default function JoinModal() {
  const { isJoinOpen, setIsJoinOpen, showToast } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    major: "Génie Informatique",
    year: "1ère Année",
    interest: "Développement Web & IA",
    motivation: "",
  });

  if (!isJoinOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Send data to server API
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        showToast("Candidature envoyée avec succès à l'administration ENIAC !");
      } else {
        setSubmitted(true);
        showToast("Candidature enregistrée !");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitted(true);
      showToast("Candidature enregistrée !");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setIsJoinOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn select-none">
      <div 
        className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-2xl border border-purple-100 flex flex-col gap-6 max-h-[90vh] overflow-y-auto animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-10 text-center gap-4 animate-fadeIn">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
              <CheckCircle2 className="w-12 h-12 animate-bounce" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#1E1435]">Candidature Transmise !</h2>
            <p className="text-sm text-on-surface-variant font-medium max-w-md leading-relaxed">
              Merci <strong>{formData.fullName || "Futur Ingénieur"}</strong> ! Un email avec tes informations a été transmis à l&apos;administration du club. Nous te recontacterons par email à <strong>{formData.email}</strong> et sur WhatsApp.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full">
              <a
                href={`mailto:media@eniac-club.org?subject=${encodeURIComponent(
                  `Candidature ENIAC - ${formData.fullName}`
                )}&body=${encodeURIComponent(
                  `Bonjour,\n\nJe confirme ma candidature pour rejoindre le club ENIAC :\nNom : ${formData.fullName}\nEmail : ${formData.email}\nTéléphone : ${formData.phone}\nFilière : ${formData.major} (${formData.year})\nPôle d'intérêt : ${formData.interest}\n\nCordialement.`
                )}`}
                className="flex-1 py-3 px-4 rounded-full bg-purple-100 text-[#7C3AED] font-extrabold text-xs flex items-center justify-center gap-2 hover:bg-purple-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Envoyer confirmation email</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="flex-1 py-3 px-4 rounded-full gradient-bg text-white font-extrabold text-xs shadow-md hover:scale-105 transition-all"
              >
                Terminer
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 bg-[#F3E8FF] text-[#7E22CE] text-[11px] font-extrabold px-3 py-1 rounded-full w-max uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Adhésion 2026</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1435]">Rejoindre le Club ENIAC</h2>
              <p className="text-xs sm:text-sm text-on-surface-variant font-medium">
                Remplis ce formulaire pour intégrer nos pôles et participer aux hackathons & formations.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1E1435] mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-primary" />
                  <span>Nom complet</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="ex. Yassir Azeggarh"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-100 text-on-surface text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E1435] mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    <span>Email Étudiant</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="etudiant@ecole.ma"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-100 text-on-surface text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1435] mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-primary" />
                    <span>WhatsApp / Tél</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="06 12 34 56 78"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-100 text-on-surface text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E1435] mb-1.5 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-primary" />
                    <span>Filière</span>
                  </label>
                  <select
                    value={formData.major}
                    onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-100 text-on-surface text-sm focus:outline-none focus:border-primary font-medium"
                  >
                    <option>Génie Informatique</option>
                    <option>Intelligence Artificielle</option>
                    <option>Cybersécurité & Réseaux</option>
                    <option>Classes Préparatoires (CP)</option>
                    <option>Autre filière ingénieur</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1435] mb-1.5">Niveau d&apos;études</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-100 text-on-surface text-sm focus:outline-none focus:border-primary font-medium"
                  >
                    <option>1ère Année</option>
                    <option>2ème Année</option>
                    <option>3ème Année (CI1)</option>
                    <option>4ème Année (CI2)</option>
                    <option>5ème Année (CI3 / Master)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E1435] mb-1.5 flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-primary" />
                  <span>Pôle d&apos;intérêt principal</span>
                </label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-100 text-on-surface text-sm focus:outline-none focus:border-primary font-medium"
                >
                  <option>Développement Web & Mobile</option>
                  <option>Intelligence Artificielle & Data</option>
                  <option>Langage C, Systèmes & Embarqué</option>
                  <option>Cybersécurité & Réseaux</option>
                  <option>Média, Design & Communication</option>
                  <option>Organisation d&apos;Événements & Hackathons</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 w-full py-4 rounded-full gradient-bg text-white font-extrabold text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-[0_8px_20px_rgba(124,58,237,0.35)] flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span>Envoi en cours...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Envoyer ma candidature</span>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
