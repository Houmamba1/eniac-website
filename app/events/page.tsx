"use client";

import React from "react";
import EventsShowcase from "@/components/EventsShowcase";

export default function EventsPage() {
  return (
    <main className="flex-grow py-12 md:py-16 px-4 md:px-margin-desktop max-w-container-max mx-auto w-full">
      <EventsShowcase />
    </main>
  );
}
