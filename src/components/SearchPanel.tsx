import React, { useState } from "react";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { FilterState } from "../types";
import { tours } from "../data/tours";

interface SearchPanelProps {
  onSearch: (filters: Partial<FilterState>) => void;
}

export default function SearchPanel({ onSearch }: SearchPanelProps) {
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  const destinationsList = tours.map((tour) => tour.title);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
      onSearch({
        searchQuery: destination,
        startDate: date,
      });
  };

  return (
    <div
      id="smart-search-panel"
      className="w-full max-w-5xl mx-auto bg-white/20 dark:bg-stone-900/40 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-3xl p-4 md:p-6 shadow-2xl relative z-20"
    >
      <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Destination Select */}
        <div className="relative" id="search-param-destination">
          <label className="block text-xs font-semibold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 font-mono">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            Nereye Gitmek İstiyorsunuz?
          </label>
          <div className="relative">
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full h-12 pl-4 pr-10 bg-white/95 text-stone-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm appearance-none cursor-pointer"
            >
              <option value="">Tüm Destinasyonlar...</option>
              {destinationsList.map((dest, i) => (
                <option key={i} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-stone-500">
              ▼
            </div>
          </div>
        </div>

        {/* Date Select */}
        <div className="relative" id="search-param-date">
          <label className="block text-xs font-semibold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 font-mono">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            Tarih Seçiniz
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full h-12 px-4 bg-white/95 text-stone-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm appearance-none cursor-pointer block"
            aria-label="Tur başlangıç tarihi"
          />
        </div>

        {/* Guest Select & Submit */}
        <div className="grid grid-cols-3 gap-2 md:col-span-2" id="search-param-guests-and-action">
          <div className="col-span-1 relative">
            <label className="block text-xs font-semibold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 font-mono">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              Kişi
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full h-12 px-2 bg-white/95 text-stone-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm cursor-pointer"
              aria-label="Kişi sayısı seçiniz"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5+">5+</option>
            </select>
          </div>

          <div className="col-span-2 pt-6">
            <button
              type="submit"
              className="w-full h-12 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>UYGUN TUR ARA</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
