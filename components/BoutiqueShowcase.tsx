"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShoppingCart,
  Heart,
  Star,
  CheckCircle2,
  Sparkles,
  Layers,
  ShieldCheck,
  Ruler,
  X,
  Flame,
  Check,
  MessageCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function BoutiqueShowcase() {
  const { addToCart, setIsCartOpen, showToast } = useApp();
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [selectedThumb, setSelectedThumb] = useState<number>(0);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const product = {
    id: "veste-zip-up-eniac",
    title: "Veste Zip-Up Officielle",
    price: 250,
    currency: "MAD",
    rating: 4.9,
    reviewsCount: 28,
    image: "/images/product-zipup-eniac.png",
    description:
      "Veste zippée à capuche en coton lourd brossé (380 GSM) conçue pour les longues sessions de code. Face avant : 'Born To Code' en relief discret. Dos : Monogramme grand format ENIAC Club aux reflets néon.",
    features: [
      "Premium 380 GSM Cotton",
      "Custom Neon Embroidery",
      "Fermeture zippée YKK renforcée",
      "Coupe ergonomique unisexe",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
  };

  const handleAddToCart = () => {
    setIsAdded(true);
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      size: selectedSize,
      image: product.image,
    });
    showToast(`${product.title} (Taille ${selectedSize}) ajouté au panier !`);
    setIsCartOpen(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    showToast(
      !isFavorite
        ? "Ajouté à vos favoris !"
        : "Retiré de vos favoris."
    );
  };

  return (
    <div className="w-full relative">
      {/* Background Soft Purple Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[600px] bg-gradient-to-tr from-purple-200/40 via-purple-100/30 to-fuchsia-100/30 rounded-full blur-[140px] -z-10 pointer-events-none" />

      {/* Main Glass / White Card Container */}
      <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-xl rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-[0_20px_60px_-15px_rgba(123,34,222,0.12)] border border-purple-100/90 relative">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* ========================================================================= */}
          {/* LEFT: PRODUCT IMAGE & THUMBNAILS (Exact match with uploaded screenshot)  */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Outer Rounded Container with corner brackets styling */}
            <div className="relative w-full max-w-md bg-white rounded-[2.5rem] p-5 sm:p-6 shadow-md border border-purple-100/80">
              
              {/* Corner decorative accent curves */}
              <div className="absolute -top-1.5 -left-1.5 w-8 h-8 border-t-2 border-l-2 border-purple-300/80 rounded-tl-2xl pointer-events-none" />
              <div className="absolute -bottom-1.5 -right-1.5 w-8 h-8 border-b-2 border-r-2 border-purple-300/80 rounded-br-2xl pointer-events-none" />

              {/* Inner Lavender Purple Screen Frame */}
              <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden bg-gradient-to-b from-[#EFE8FF] via-[#EAE1FC] to-[#F7F2FF] flex items-center justify-center p-4">
                
                {/* Floating Neon Particles & Halo Glow */}
                <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-cyan-400/30 rounded-full blur-2xl pointer-events-none animate-pulse" />
                <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-fuchsia-500/30 rounded-full blur-2xl pointer-events-none animate-pulse" />
                <div className="absolute bottom-6 inset-x-8 h-12 bg-purple-600/25 rounded-full blur-xl pointer-events-none" />

                {/* Micro floating sparkle dots */}
                <span className="absolute top-8 left-8 w-1.5 h-1.5 rounded-full bg-purple-400 opacity-60 animate-ping" />
                <span className="absolute top-12 right-10 w-1.5 h-1.5 rounded-full bg-fuchsia-400 opacity-70 animate-ping" />
                <span className="absolute bottom-16 left-12 w-1 h-1 rounded-full bg-cyan-400 opacity-60" />
                <span className="absolute bottom-12 right-14 w-1.5 h-1.5 rounded-full bg-purple-300 opacity-80" />

                {/* Top Right "Limited Edition" Pill Badge */}
                <div className="absolute top-3.5 right-3.5 z-20">
                  <span className="bg-white/95 backdrop-blur-md text-[#9333EA] text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm border border-purple-100/90 flex items-center gap-1.5">
                    <span className="text-rose-500 text-xs">♥</span>
                    <span>Limited Edition</span>
                  </span>
                </div>

                {/* Product Image with Zoom & Angle view transitions */}
                <div className="relative w-full h-full flex items-center justify-center transition-all duration-500">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className={`object-contain p-2 transition-transform duration-500 drop-shadow-[0_18px_25px_rgba(123,34,222,0.25)] ${
                      selectedThumb === 1
                        ? "scale-125 -translate-x-6"
                        : selectedThumb === 2
                        ? "scale-125 translate-x-6"
                        : "scale-100"
                    }`}
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Bottom 3 Thumbnails */}
            <div className="flex items-center gap-3 mt-5">
              {[
                { id: 0, label: "Vue complète" },
                { id: 1, label: "Zoom Avant" },
                { id: 2, label: "Zoom Dos" },
              ].map((thumb, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedThumb(thumb.id)}
                  className={`relative w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden transition-all duration-200 ${
                    selectedThumb === thumb.id
                      ? "bg-purple-100/80 border-2 border-[#8B5CF6] shadow-md scale-105 ring-2 ring-purple-300/40"
                      : "bg-purple-50/70 border border-purple-200/70 hover:bg-purple-100/60 opacity-70 hover:opacity-100"
                  }`}
                  title={thumb.label}
                >
                  {idx === 0 ? (
                    <div className="relative w-8 h-8">
                      <Image
                        src={product.image}
                        alt="Thumbnail"
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="text-purple-600">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT: DETAILS, RATING, SPECS, SIZES & ACTIONS                            */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            
            {/* 2. Product Title */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1435] leading-[1.1] tracking-tight">
                Veste Zip-Up <br />
                Officielle
              </h1>
            </div>

            {/* 3. Price & Star Rating */}
            <div className="flex flex-wrap items-center gap-4 py-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#7C3AED] tracking-tight">
                {product.price} {product.currency}
              </span>

              {/* Star Rating */}
              <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <span className="font-bold text-[#1E1435]">({product.rating})</span>
              </div>
            </div>

            {/* 4. Description */}
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed font-medium">
              {product.description}
            </p>

            {/* 5. Features checklist with purple circle checks */}
            <div className="space-y-2 py-1">
              {product.features.slice(0, 2).map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1E1435]">
                  <div className="w-4 h-4 rounded-full bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* 6. Size Selection Header + Guide des tailles */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs sm:text-sm font-extrabold text-[#1E1435]">
                  Sélectionner la taille
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide(true)}
                  className="text-xs text-[#7C3AED] font-bold underline hover:text-[#6D28D9] transition-colors"
                >
                  Guide des tailles
                </button>
              </div>

              {/* 7. Size Pill Buttons */}
              <div className="flex gap-2.5 sm:gap-3">
                {product.sizes.map((s) => {
                  const isSelected = selectedSize === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full text-xs font-extrabold transition-all duration-200 flex items-center justify-center ${
                        isSelected
                          ? "bg-[#7C3AED] text-white shadow-[0_6px_20px_rgba(124,58,237,0.45)] scale-105"
                          : "bg-white text-[#4B5563] hover:bg-purple-50 hover:text-[#7C3AED] border border-purple-200/80 shadow-sm"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 8. Bottom Action Row: Add to Cart Button + WhatsApp Direct + Favorite Heart */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-purple-100/80">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 py-4 px-6 rounded-full font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md ${
                  isAdded
                    ? "bg-emerald-600 text-white shadow-emerald-500/30 scale-98"
                    : "gradient-bg text-white hover:shadow-[0_10px_25px_-5px_rgba(123,34,222,0.45)] hover:scale-[1.02] active:scale-95"
                }`}
              >
                {isAdded ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 animate-bounce" />
                    <span>Ajouté au panier !</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>Ajouter au panier</span>
                  </>
                )}
              </button>

              {/* WhatsApp Direct Order Button */}
              <a
                href={`https://wa.me/212600000000?text=${encodeURIComponent(
                  `Bonjour ENIAC Club, je souhaite commander la Veste Zip-Up Officielle ENIAC (Taille : ${selectedSize}, Prix : ${product.price} ${product.currency}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-5 rounded-full font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_8px_20px_rgba(37,211,102,0.35)] hover:scale-105 active:scale-95 transition-all duration-200"
                title="Commander directement sur WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>

              {/* Heart Wishlist Button */}
              <button
                type="button"
                onClick={toggleFavorite}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm border ${
                  isFavorite
                    ? "bg-rose-50 border-rose-200 text-rose-500 scale-105"
                    : "bg-white border-purple-200/80 text-[#1E1435] hover:bg-purple-50 hover:text-rose-500"
                }`}
                title="Ajouter aux favoris"
              >
                <Heart
                  className={`w-5 h-5 transition-transform ${
                    isFavorite ? "fill-rose-500 text-rose-500 scale-110" : ""
                  }`}
                />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* SIZE GUIDE MODAL                                                          */}
      {/* ========================================================================= */}
      {showSizeGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 relative animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowSizeGuide(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-surface-container hover:bg-black hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Ruler className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-extrabold text-[#1E1435]">
                Guide des Tailles ENIAC
              </h3>
            </div>
            <p className="text-xs text-on-surface-variant mb-5">
              Mesures en centimètres (cm) pour la veste zippée unisexe.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-purple-50 text-[#7C3AED] font-extrabold">
                    <th className="p-3 rounded-l-xl">Taille</th>
                    <th className="p-3">Poitrine (cm)</th>
                    <th className="p-3">Longueur (cm)</th>
                    <th className="p-3 rounded-r-xl">Manches (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100 font-medium text-[#1E1435]">
                  <tr>
                    <td className="p-3 font-bold text-primary">S</td>
                    <td className="p-3">104</td>
                    <td className="p-3">68</td>
                    <td className="p-3">64</td>
                  </tr>
                  <tr className="bg-purple-50/40">
                    <td className="p-3 font-bold text-primary">M</td>
                    <td className="p-3">110</td>
                    <td className="p-3">71</td>
                    <td className="p-3">66</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-primary">L</td>
                    <td className="p-3">116</td>
                    <td className="p-3">74</td>
                    <td className="p-3">68</td>
                  </tr>
                  <tr className="bg-purple-50/40">
                    <td className="p-3 font-bold text-primary">XL</td>
                    <td className="p-3">122</td>
                    <td className="p-3">77</td>
                    <td className="p-3">70</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-primary">XXL</td>
                    <td className="p-3">128</td>
                    <td className="p-3">80</td>
                    <td className="p-3">72</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => setShowSizeGuide(false)}
              className="w-full mt-6 py-3 rounded-full gradient-bg text-white font-extrabold text-xs shadow"
            >
              Fermer le guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
