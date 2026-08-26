"use client";

import React from "react";
import Image from "next/image";
import { ShoppingBag, ArrowRight, Sparkles } from "lucide-react";

export default function MerchHeroBanner() {
  const scrollToProducts = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("products");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/products";
    }
  };

  return (
    <section className="py-10 px-4 md:px-margin-desktop max-w-container-max mx-auto select-none">
      {/* Outer Banner Card matching screenshot exactly */}
      <div className="relative rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-14 overflow-hidden bg-gradient-to-r from-[#F6F0FF] via-[#EFE6FD] to-[#E9DCFF] border border-purple-200/80 shadow-[0_15px_45px_-10px_rgba(123,34,222,0.12)]">
        
        {/* Subtle Background Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-300/30 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-fuchsia-300/25 rounded-full blur-[100px] pointer-events-none" />
        
        {/* Micro-dot grid background texture */}
        <div 
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#9333EA 0.75px, transparent 0.75px)",
            backgroundSize: "20px 20px"
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* ========================================================================= */}
          {/* LEFT: TEXT & CTA                                                          */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* 2. Headline matching screenshot in French */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.1] tracking-tight mb-4">
              <span className="text-[#9333EA] block">Portez l&apos;Avenir.</span>
              <span className="text-[#1E1435] block">Représentez la Communauté.</span>
            </h2>

            {/* 3. Description in French */}
            <p className="text-xs sm:text-sm md:text-base text-[#4B5563] max-w-lg font-medium leading-relaxed mb-8">
              Des vêtements haute qualité conçus pour les innovateurs, les créateurs et les futurs leaders de la tech. Affichez votre fierté ENIAC.
            </p>

            {/* 4. Action Button with Shopping Bag in French */}
            <a
              href="#products"
              onClick={scrollToProducts}
              className="inline-flex items-center gap-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-[0_8px_20px_rgba(124,58,237,0.35)] hover:shadow-[0_12px_28px_rgba(124,58,237,0.5)] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <span>Accéder à la Boutique</span>
              <ShoppingBag className="w-4 h-4" />
            </a>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT: TILTED 3D FLOATING MERCH CARD                                      */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group cursor-pointer w-full max-w-sm sm:max-w-md transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
              
              {/* Card Container with Soft Purple Backdrop */}
              <div className="relative aspect-[16/10] sm:aspect-[16/11] rounded-[2rem] p-6 bg-gradient-to-b from-white/90 via-[#F3EAFC] to-[#E9DCFF] border border-purple-200/90 shadow-[0_20px_40px_-10px_rgba(123,34,222,0.25)] flex items-center justify-center overflow-hidden">
                
                {/* Floating neon light aura */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-400/30 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                
                {/* Micro sparkle particles */}
                <span className="absolute top-6 left-8 w-1.5 h-1.5 rounded-full bg-purple-400 opacity-70 animate-ping" />
                <span className="absolute bottom-8 right-10 w-1.5 h-1.5 rounded-full bg-fuchsia-400 opacity-80 animate-ping" />
                <span className="absolute top-10 right-14 w-1 h-1 rounded-full bg-cyan-400 opacity-60" />

                {/* The Real Zip-Up Hoodie floating */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src="/images/product-zipup-eniac.png"
                    alt="ENIAC Official Hoodie"
                    fill
                    className="object-contain p-2 drop-shadow-[0_15px_25px_rgba(123,34,222,0.3)] group-hover:scale-110 transition-transform duration-500 ease-out"
                    priority
                  />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
