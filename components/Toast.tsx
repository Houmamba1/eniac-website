"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { CheckCircle } from "lucide-react";

export default function Toast() {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-on-surface text-surface px-5 py-3 rounded-2xl shadow-xl animate-bounce">
      <CheckCircle className="w-5 h-5 text-secondary-container" />
      <span className="font-label-md text-label-md">{toastMessage}</span>
    </div>
  );
}
