"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  ShoppingCart,
  Sparkles,
  Eye,
  Check,
  Zap,
  Shield,
  Layers,
  Award,
  Box,
} from "lucide-react";

export interface ProductItem {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: string;
  categoryLabel?: string;
  badge?: string;
  badgeColor?: string;
  description: string;
  specs?: string[];
  sizes?: string[];
  image: string;
  glowColor?: string;
  tagline?: string;
}

interface Product3DCardProps {
  product: ProductItem;
  selectedSize?: string;
  onSelectSize?: (size: string) => void;
  onAddToCart: (product: ProductItem) => void;
  onQuickView?: (product: ProductItem) => void;
}

export default function Product3DCard({
  product,
  selectedSize,
  onSelectSize,
  onAddToCart,
  onQuickView,
}: Product3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isAdded, setIsAdded] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -12;
    const rY = ((x - centerX) / centerX) * 12;

    setRotateX(rX);
    setRotateY(rY);
    setGlowPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdded(true);
    onAddToCart(product);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 w-full select-none"
      style={{ minHeight: "440px" }}
    >
      <div
        className="relative h-full w-full rounded-[2.2rem] p-5 sm:p-6 transition-all duration-300 ease-out preserve-3d glow-card-3d flex flex-col justify-between overflow-hidden"
        style={{
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`
            : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
        }}
      >
        {/* Dynamic Holographic Light Glare tracking mouse */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[2.2rem] opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.35 : 0,
            background: `radial-gradient(circle 280px at ${glowPos.x}% ${glowPos.y}%, rgba(245, 105, 253, 0.45), rgba(123, 34, 222, 0.1) 40%, transparent 80%)`,
          }}
        />

        {/* 3D Floating Top Accent Ribbon */}
        <div className="absolute top-0 left-8 right-8 h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />

        {/* Top Header info (Badge & 3D Spec) */}
        <div className="flex items-center justify-between gap-2 mb-3 z-10 translate-z-20">
          <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-md text-primary text-[10px] sm:text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm border border-purple-100/80">
            <Sparkles className="w-3 h-3 text-secondary animate-pulse" />
            <span>{product.badge || "ENIAC Merch"}</span>
          </span>

          {onQuickView && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-purple-100 hover:bg-primary hover:text-white text-on-surface-variant flex items-center justify-center transition-all hover:scale-110"
              title="Aperçu 3D détaillé"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* ========================================================================= */}
        {/* 3D FLOATING PRODUCT PODIUM & VISUAL                                      */}
        {/* ========================================================================= */}
        <div className="relative w-full aspect-[4/3] rounded-2xl mb-4 flex items-center justify-center p-2 preserve-3d overflow-hidden bg-gradient-to-b from-purple-50/50 via-surface-container/60 to-white border border-purple-100/50 shadow-inner group">
          {/* Cyber 3D Holographic Stage Ring & Glow */}
          <div className="absolute inset-x-4 bottom-2 h-16 rounded-full glow-podium opacity-70 group-hover:opacity-100 transition-opacity duration-500 blur-sm pointer-events-none" />
          
          <div className="absolute bottom-3 w-3/4 h-6 rounded-[100%] border border-primary/30 bg-primary/5 group-hover:scale-110 group-hover:border-secondary/50 transition-all duration-500 pointer-events-none" />

          {/* 3D Floating Product Image */}
          <div
            className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out preserve-3d"
            style={{
              transform: isHovered ? "translateZ(35px) scale(1.08)" : "translateZ(10px) scale(1)",
            }}
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain p-2 drop-shadow-[0_15px_20px_rgba(41,32,68,0.2)] group-hover:drop-shadow-[0_25px_30px_rgba(123,34,222,0.35)] transition-all duration-500"
            />
          </div>

          {/* Floating 3D Holographic Tag */}
          <div className="absolute bottom-2 right-2.5 bg-black/70 backdrop-blur-md text-white font-mono text-[9px] px-2 py-0.5 rounded-full border border-white/20 opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1">
            <Box className="w-2.5 h-2.5 text-secondary" />
            <span>3D EDITION</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PRODUCT DETAILS (Title, Price, Sizes)                                    */}
        {/* ========================================================================= */}
        <div className="flex flex-col flex-grow justify-between z-10 translate-z-10">
          <div>
            {/* Title & 3D Metallic Price Tag */}
            <div className="flex justify-between items-start mb-1.5 gap-2">
              <h3 className="font-extrabold text-sm sm:text-base text-[#1E1435] leading-tight tracking-tight group-hover:text-primary transition-colors">
                {product.title}
              </h3>
              <div className="shrink-0 bg-gradient-to-r from-primary/10 via-purple-100 to-secondary/10 border border-primary/25 px-2.5 py-1 rounded-xl shadow-sm">
                <span className="font-extrabold text-xs sm:text-sm gradient-text whitespace-nowrap">
                  {product.price.toFixed(0)} {product.currency}
                </span>
              </div>
            </div>

            <p className="text-[11px] sm:text-xs text-on-surface-variant font-medium leading-relaxed line-clamp-2 mb-3">
              {product.description}
            </p>
          </div>

          {/* Size Selectors & 3D Interactive Pills */}
          <div className="pt-2 border-t border-purple-100/60 mt-auto">
            {product.sizes && product.sizes.length > 0 && (
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-bold text-outline uppercase tracking-wider">
                  Taille
                </span>
                <div className="flex gap-1">
                  {product.sizes.map((s) => {
                    const isSelected = (selectedSize || product.sizes![0]) === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectSize) onSelectSize(s);
                        }}
                        className={`w-7 h-7 rounded-lg text-[10px] font-extrabold transition-all duration-200 flex items-center justify-center ${
                          isSelected
                            ? "gradient-bg text-white shadow-[0_4px_12px_rgba(123,34,222,0.35)] scale-110 -translate-y-0.5"
                            : "bg-surface-container text-on-surface-variant hover:bg-purple-50 hover:text-primary border border-purple-100"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3D Glow Add to Cart Button */}
            <button
              type="button"
              onClick={handleAddClick}
              className={`w-full py-3 rounded-2xl font-extrabold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
                isAdded
                  ? "bg-emerald-600 text-white scale-98 shadow-emerald-500/30"
                  : "gradient-bg text-white hover:shadow-[0_10px_25px_-5px_rgba(123,34,222,0.45)] hover:scale-[1.02] active:scale-95"
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 animate-bounce" />
                  <span>Ajouté au panier !</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Ajouter au panier</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
