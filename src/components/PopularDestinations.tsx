import React from "react";
import { Sparkles, MapPin } from "lucide-react";
import { destinations } from "../data/destinations";

interface PopularDestinationsProps {
  onSelectDestination: (destName: string) => void;
}

export default function PopularDestinations({ onSelectDestination }: PopularDestinationsProps) {
  return (
    <section id="popular-destinations-section" className="py-16 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header details */}
        <div className="text-center md:text-left md:flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-mono">
              ★ SEÇKİN POPÜLER DESTİNASYONLAR
            </span>
            <h3 className="font-display font-bold text-2xl md:text-4xl text-stone-900 tracking-tight mt-1.5">
              En Çok Tercih Edilen <br className="hidden md:block" /> Rüya Rotamızı Seçin
            </h3>
          </div>
          <p className="text-stone-500 text-xs md:text-sm font-light mt-3 md:mt-0 max-w-md md:text-right">
            Eskişehir, İstanbul, Adalar ve Karadeniz rotalarının öne çıktığı güncel tur programlarımızı keşfedin.
          </p>
        </div>

        {/* Categories / Destinations Masonry-like look Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="destinations-cards-grid">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onSelectDestination(dest.slug)}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Background cover image */}
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />

              {/* Shading Gradients overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent opacity-85 group-hover:opacity-90 transition-opacity" />

              {/* Floating tour counter upper top right */}
              <span className="absolute top-4 right-4 bg-amber-500 text-stone-950 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest font-mono shadow-md">
                {dest.tourCount} AKTİF TUR
              </span>

              {/* Text metadata block overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white">
                <div className="flex items-center gap-1 text-amber-300 text-[10px] font-bold font-mono tracking-wider uppercase mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {dest.name === "Eskişehir"
                      ? "İç Anadolu"
                      : dest.name === "Karadeniz"
                      ? "Karadeniz"
                      : "Marmara"}
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-stone-100 group-hover:text-amber-400 transition-colors">
                  {dest.name}
                </h4>
                <p className="text-stone-300 text-xs font-light tracking-wide leading-relaxed line-clamp-2 mt-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  {dest.description}
                </p>
                <span className="text-[10px] text-amber-300 font-mono tracking-widest uppercase font-bold mt-3 block group-hover:underline">
                  TURLARI LİSTELE →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
