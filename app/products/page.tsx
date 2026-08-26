"use client";

import React from "react";
import BoutiqueShowcase from "@/components/BoutiqueShowcase";

export default function ProductsPage() {
  return (
    <main className="flex-grow py-12 md:py-16 px-4 md:px-margin-desktop max-w-container-max mx-auto w-full">
      <BoutiqueShowcase />
    </main>
  );
}
