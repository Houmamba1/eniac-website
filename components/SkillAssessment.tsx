"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Code2,
  Cpu,
  Shield,
  CheckCircle2,
  RotateCcw,
  MapPin,
  Users,
  Award,
  Layers,
} from "lucide-react";

interface Question {
  id: number;
  category: "python_beginner" | "python_intermediate" | "c_lang";
  question: string;
  options: string[];
  correctIndex: number;
}

export default function SkillAssessment() {
  const [activeCategory, setActiveCategory] = useState<"python_beginner" | "python_intermediate" | "c_lang">("python_beginner");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const questionsByCategory: { [key in "python_beginner" | "python_intermediate" | "c_lang"]: Question[] } = {
    python_beginner: [
      {
        id: 1,
        category: "python_beginner",
        question: "Comment déclare-t-on correctement une fonction en Python ?",
        options: [
          "def ma_fonction():",
          "function ma_fonction() {}",
          "func ma_fonction():",
        ],
        correctIndex: 0,
      },
      {
        id: 2,
        category: "python_beginner",
        question: "Quelle structure de données en Python est ordonnée et modifiable (mutable) ?",
        options: [
          "Tuple ()",
          "Liste []",
          "Chaîne de caractères \"\"",
        ],
        correctIndex: 1,
      },
      {
        id: 3,
        category: "python_beginner",
        question: "Que renvoie l'instruction len([10, 20, 30, 40]) en Python ?",
        options: [
          "4",
          "3",
          "[10, 20, 30, 40]",
        ],
        correctIndex: 0,
      },
    ],
    python_intermediate: [
      {
        id: 1,
        category: "python_intermediate",
        question: "Que produit l'expression [x**2 for x in range(5) if x % 2 == 0] ?",
        options: [
          "[0, 4, 16]",
          "[1, 9]",
          "[0, 1, 4, 9, 16]",
        ],
        correctIndex: 0,
      },
      {
        id: 2,
        category: "python_intermediate",
        question: "Quel mot-clé est utilisé pour créer une fonction anonyme en une ligne en Python ?",
        options: [
          "lambda",
          "anonymous",
          "arrow",
        ],
        correctIndex: 0,
      },
      {
        id: 3,
        category: "python_intermediate",
        question: "Quelle méthode spéciale est appelée lors de l'initialisation d'un objet en POO Python ?",
        options: [
          "__init__(self)",
          "__construct__()",
          "__create__(self)",
        ],
        correctIndex: 0,
      },
    ],
    c_lang: [
      {
        id: 1,
        category: "c_lang",
        question: "En langage C, quel opérateur permet d'obtenir l'adresse mémoire d'une variable 'x' ?",
        options: [
          "&x",
          "*x",
          "%x",
        ],
        correctIndex: 0,
      },
      {
        id: 2,
        category: "c_lang",
        question: "Quelle fonction de la bibliothèque <stdlib.h> permet d'allouer dynamiquement de la mémoire ?",
        options: [
          "malloc()",
          "alloc()",
          "new()",
        ],
        correctIndex: 0,
      },
      {
        id: 3,
        category: "c_lang",
        question: "Que se passe-t-il si l'on alloue de la mémoire avec malloc() sans jamais appeler free() ?",
        options: [
          "Une fuite de mémoire (Memory Leak)",
          "Une erreur de syntaxe à la compilation",
          "La mémoire est libérée instantanément à la fin du bloc",
        ],
        correctIndex: 0,
      },
    ],
  };

  const currentQuestions = questionsByCategory[activeCategory];
  const currentQuestion = currentQuestions[currentQuestionIndex];
  const totalQuestions = currentQuestions.length;

  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: optionIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    currentQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  const resetTest = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setIsSubmitted(false);
  };

  const score = calculateScore();
  const getLevelLabel = () => {
    if (score === 3) return "Avancé";
    if (score >= 1) return "Intermédiaire";
    return "Débutant Curieux";
  };

  return (
    <section className="py-16 px-4 md:px-margin-desktop max-w-container-max mx-auto select-none relative" id="assessment">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-tr from-purple-200/30 via-fuchsia-100/25 to-indigo-100/20 rounded-full blur-[130px] -z-10 pointer-events-none" />

      {/* 1. Header matching screenshot */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1435] leading-tight tracking-tight mb-4">
          Évalue ton <span className="gradient-text">potentiel IT</span>
        </h2>

        <p className="text-xs sm:text-sm md:text-base text-on-surface-variant font-medium leading-relaxed max-w-xl mx-auto mb-6">
          Découvre tes points forts et trouve les formations ENIAC parfaitement adaptées à ton niveau. Que tu sois débutant curieux ou codeur chevronné, on a un parcours pour toi.
        </p>
      </div>

      {/* 2. Interactive Main Quiz Card Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-[0_15px_45px_-10px_rgba(123,34,222,0.1)] border border-purple-100/90 mb-16 relative">
        
        {!isSubmitted ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            
            {/* LEFT COLUMN: Progress & Category Pills */}
            <div className="md:col-span-4 flex flex-col gap-6">
              
              {/* Progress Bar */}
              <div className="bg-purple-50/70 p-4 rounded-2xl border border-purple-100/70">
                <div className="flex items-center justify-between text-xs font-extrabold text-[#1E1435] mb-2">
                  <span>Progression</span>
                  <span className="text-[#7C3AED]">
                    {currentQuestionIndex + 1}/{totalQuestions}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-purple-200/60 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 rounded-full"
                    style={{
                      width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Category Track Pills */}
              <div className="flex flex-col gap-2.5">
                {[
                  { id: "python_beginner", label: "Python Débutant", icon: <Code2 className="w-4 h-4" /> },
                  { id: "python_intermediate", label: "Python Intermédiaire", icon: <Cpu className="w-4 h-4" /> },
                  { id: "c_lang", label: "Langage C & Systèmes", icon: <Shield className="w-4 h-4" /> },
                ].map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id as any);
                        setCurrentQuestionIndex(0);
                        setSelectedAnswers({});
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-extrabold transition-all duration-200 ${
                        isActive
                          ? "bg-purple-50 text-[#7C3AED] border-2 border-purple-300/80 shadow-sm"
                          : "bg-white text-[#4B5563] hover:bg-purple-50/60 border border-purple-100"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {cat.icon}
                        <span>{cat.label}</span>
                      </div>
                      {isActive && <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Question & Options */}
            <div className="md:col-span-8 flex flex-col justify-between min-h-[300px]">
              
              <div>
                {/* Question Badge */}
                <span className="text-[11px] font-extrabold text-[#BE185D] uppercase tracking-wider mb-2 block">
                  QUESTION {currentQuestionIndex + 1}
                </span>

                {/* Question Text */}
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1E1435] leading-snug tracking-tight mb-6">
                  {currentQuestion.question}
                </h3>

                {/* Options List */}
                <div className="space-y-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedAnswers[currentQuestion.id] === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-3.5 border ${
                          isSelected
                            ? "bg-[#F3E8FF] border-[#7C3AED] text-[#1E1435] shadow-sm ring-1 ring-[#7C3AED]"
                            : "bg-white border-purple-200/70 text-[#4B5563] hover:bg-purple-50/50 hover:border-purple-300"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                            isSelected
                              ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                              : "border-purple-300 bg-white"
                          }`}
                        >
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Nav: Retour & Suivant */}
              <div className="flex items-center justify-between pt-8 mt-6 border-t border-purple-100/70">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentQuestionIndex === 0}
                  className={`text-xs font-extrabold flex items-center gap-1.5 transition-colors ${
                    currentQuestionIndex === 0
                      ? "text-outline/40 cursor-not-allowed"
                      : "text-[#4B5563] hover:text-[#7C3AED]"
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Retour</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={selectedAnswers[currentQuestion.id] === undefined}
                  className={`py-3 px-6 rounded-full font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all duration-200 ${
                    selectedAnswers[currentQuestion.id] !== undefined
                      ? "gradient-bg text-white shadow-[0_6px_18px_rgba(124,58,237,0.35)] hover:scale-105 active:scale-95"
                      : "bg-purple-100 text-purple-300 cursor-not-allowed"
                  }`}
                >
                  <span>{currentQuestionIndex === totalQuestions - 1 ? "Terminer" : "Suivant"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        ) : (
          /* Result Summary */
          <div className="text-center py-6 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center mb-4 shadow-inner">
              <Award className="w-8 h-8" />
            </div>

            <span className="bg-purple-100 text-[#7C3AED] text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-2">
              Résultat de ton évaluation
            </span>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1E1435] mb-2">
              Niveau : <span className="gradient-text">{getLevelLabel()}</span>
            </h3>

            <p className="text-xs sm:text-sm text-on-surface-variant font-medium max-w-md mb-6">
              Score obtenu : <strong>{score} / {totalQuestions}</strong> correctes dans le parcours{" "}
              <strong>{activeCategory.toUpperCase()}</strong>. Voici les ateliers recommandés pour booster tes compétences.
            </p>

            <button
              type="button"
              onClick={resetTest}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-purple-200 text-[#7C3AED] font-extrabold text-xs hover:bg-purple-50 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Refaire le test</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
