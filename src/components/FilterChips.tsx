import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FilterChipsProps {
  selectedTag: string;
  onSelectTag: (tag: string) => void;
}

export default function FilterChips({
  selectedTag,
  onSelectTag,
}: FilterChipsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const chips = [
    { label: "Tüm Turlar", tag: "Tümü" },
    { label: "Günübirlik Turlar", tag: "Günübirlik" },
    { label: "Eskişehir Turu", tag: "Eskişehir" },
    { label: "İstanbul Turu", tag: "İstanbul" },
    { label: "Adalar Turu", tag: "Adalar" },
    { label: "Karadeniz Turu", tag: "Karadeniz" },
    { label: "Konaklamalı Turlar", tag: "Konaklamalı" }
  ];

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 250;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const handleChipClick = (chip: typeof chips[0]) => {
    onSelectTag(chip.tag);
  };

  const isChipActive = (chip: typeof chips[0]) => {
    return selectedTag === chip.tag;
  };

  return (
    <div
      id="filter-chips-bar"
      className="sticky top-[60px] md:top-[70px] z-30 bg-stone-50/95 backdrop-blur-md border-b border-stone-200 py-3 block shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative flex items-center">
        {/* Left scroll button */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-1 md:left-5 z-10 bg-white/90 p-1.5 rounded-full shadow-md border border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-amber-500 cursor-pointer hidden sm:block active:scale-95 transition-transform"
          aria-label="Sola Kaydır"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Horizontal scroll chips holder */}
        <div
          ref={scrollContainerRef}
          className="flex gap-2 overflow-x-auto no-scrollbar py-1 px-1 sm:px-6 w-full scroll-smooth select-none items-center"
        >
          {chips.map((chip, idx) => {
            const active = isChipActive(chip);
            return (
              <button
                key={idx}
                onClick={() => handleChipClick(chip)}
                className={`flex-none px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border duration-150 cursor-pointer hover:border-amber-500 ${
                  active
                    ? "bg-amber-500 text-white border-amber-500 shadow-sm shadow-amber-500/20 scale-[1.03]"
                    : "bg-white text-stone-700 border-stone-200 hover:text-amber-500 hover:bg-amber-50/50"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Right scroll button */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-1 md:right-5 z-10 bg-white/90 p-1.5 rounded-full shadow-md border border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-amber-500 cursor-pointer hidden sm:block active:scale-95 transition-transform"
          aria-label="Sağa Kaydır"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
