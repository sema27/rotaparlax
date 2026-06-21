import React from "react";
import { Shield, Sparkles, Smile, PlaneTakeoff } from "lucide-react";
import { motion } from "motion/react";
import SearchPanel from "./SearchPanel";
import { FilterState } from "../types";

interface HeroProps {
  onSearch: (filters: Partial<FilterState>) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  return (
    <section id="hero-section" className="relative min-h-[calc(100svh-70px)] md:min-h-[90vh] py-10 md:py-0 flex items-center justify-center overflow-hidden">
      {/* Immersive Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/15/Sazova_Park.jpg"
          alt="Rota Parlax World Turizm seyahat manzarası"
          className="w-full h-full object-cover scale-105 animate-pulse-slow filter brightness-75"
          referrerPolicy="no-referrer"
        />
        {/* Premium Dark-Silver Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/60 via-stone-900/30 to-stone-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/40" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 text-center text-white flex flex-col items-center justify-center pt-10 md:pt-20">
        
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-6 font-mono"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Rota Parlax World Turizm</span>
        </motion.div>

        {/* Display Typography Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 drop-shadow-md text-stone-100"
        >
          Hayalinizdeki Seyahati <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">
            Lüks ve Konforla
          </span>{" "}
          Keşfedin
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-stone-200/90 max-w-2xl font-light mb-8 md:mb-10 leading-relaxed drop-shadow"
        >
          Kişiye özel planlamalar ve profesyonel rehberlik ile, hayalinizdeki yolculuğu güvenli bir deneyime dönüştürüyoruz.
        </motion.p>

        {/* Integrated Search Finder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full"
        >
          <SearchPanel onSearch={onSearch} />
        </motion.div>

        {/* Visual Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mt-8 text-stone-300/80 text-xs font-mono tracking-wider uppercase"
          id="hero-trust-badges"
        >
          <div className="flex items-center gap-2 bg-stone-900/40 backdrop-blur-sm px-4 py-2 rounded-full border border-stone-800">
            <Shield className="w-4 h-4 text-amber-500" />
            <span>%100 Güvenli Ödeme & Rezervasyon</span>
          </div>
          <div className="flex items-center gap-2 bg-stone-900/40 backdrop-blur-sm px-4 py-2 rounded-full border border-stone-800">
            <PlaneTakeoff className="w-4 h-4 text-emerald-500" />
            <span>Hatice Ekici Rezervasyon Hattı</span>
          </div>
          <div className="flex items-center gap-2 bg-stone-900/40 backdrop-blur-sm px-4 py-2 rounded-full border border-stone-800">
            <Smile className="w-4 h-4 text-blue-400" />
            <span>%98.7 Müşteri Memnuniyeti</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
