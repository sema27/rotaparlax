import React from "react";
import { X, RotateCcw, Filter, Coins, Clock, Star, Landmark, Bus, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FilterState } from "../types";

interface DrawerFilterProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onChangeFilters: (filters: FilterState) => void;
}

export default function DrawerFilter({
  isOpen,
  onClose,
  filters,
  onChangeFilters
}: DrawerFilterProps) {
  const regions = ["Tümü", "Marmara", "İç Anadolu", "Karadeniz"];
  const countries = ["Tümü", "Türkiye"];
  const transportTypes = ["Tümü", "Otobüs"];
  const themes = ["Tümü", "Kültür", "Doğa & Macera", "Deniz & Tatil"];

  const handleResetFilters = () => {
    onChangeFilters({
      searchQuery: "",
      category: "Tümü",
      tag: "Tümü",
      region: "Tümü",
      country: "Tümü",
      city: "Tümü",
      priceMin: 0,
      priceMax: 100000,
      durationDays: [],
      transportType: "Tümü",
      hotelStars: null,
      startDate: "",
      theme: ""
    });
  };

  const handleDurationToggle = (day: number) => {
    let updatedDurations = [...filters.durationDays];
    if (updatedDurations.includes(day)) {
      updatedDurations = updatedDurations.filter((d) => d !== day);
    } else {
      updatedDurations.push(day);
    }
    onChangeFilters({ ...filters, durationDays: updatedDurations });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
            id="drawer-backdrop"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white text-stone-900 shadow-2xl z-50 flex flex-col"
            id="advanced-drawer-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200 bg-stone-50">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-amber-500" />
                <h3 className="font-display font-bold text-lg text-stone-800">Gelişmiş Filtreleme</h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleResetFilters}
                  className="flex items-center gap-1 text-xs text-stone-500 hover:text-amber-500 transition-colors font-semibold cursor-pointer active:scale-95"
                  title="Filtreleri Temizle"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Temizle</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-stone-200 text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
                  aria-label="Kapat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Filters */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Region Select */}
              <div id="drawer-filter-region">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-amber-500" /> Coğrafi Bölge
                </label>
                <select
                  value={filters.region}
                  onChange={(e) => onChangeFilters({ ...filters, region: e.target.value })}
                  className="w-full h-11 px-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  {regions.map((reg, idx) => (
                    <option key={idx} value={reg === "Tümü" ? "Tümü" : reg}>
                      {reg}
                    </option>
                  ))}
                </select>
              </div>

              {/* Country Select */}
              <div id="drawer-filter-country">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                  <Landmark className="w-4 h-4 text-amber-500" /> Destinasyon Ülke
                </label>
                <select
                  value={filters.country}
                  onChange={(e) => onChangeFilters({ ...filters, country: e.target.value })}
                  className="w-full h-11 px-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  {countries.map((c, idx) => (
                    <option key={idx} value={c === "Tümü" ? "Tümü" : c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div id="drawer-filter-price">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-3 font-mono flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Coins className="w-4 h-4 text-amber-500" /> Maksimum Bütçe</span>
                  <span className="text-amber-600 font-sans font-bold">{filters.priceMax.toLocaleString("tr-TR")} TL</span>
                </label>
                <input
                  type="range"
                  min="5000"
                  max="100000"
                  step="2500"
                  value={filters.priceMax}
                  onChange={(e) => onChangeFilters({ ...filters, priceMax: parseInt(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                  aria-label="Fiyat aralığı seçiniz"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-1">
                  <span>5.000 TL</span>
                  <span>100.000 TL</span>
                </div>
              </div>

              {/* Tour Duration */}
              <div id="drawer-filter-duration">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-500" /> Tur Süresi (Gün Sayısı)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 4, 5, 7, 8].map((day) => {
                    const selected = filters.durationDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleDurationToggle(day)}
                        className={`py-2 px-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          selected
                            ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                            : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                        }`}
                      >
                        {day} Gün
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Theme Selector */}
              <div id="drawer-filter-theme">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 font-mono">
                  Tur Konsept Teması
                </label>
                <div className="flex flex-wrap gap-2">
                  {themes.map((theme, idx) => {
                    const selected = filters.theme === theme || (theme === "Tümü" && !filters.theme);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => onChangeFilters({ ...filters, theme: theme === "Tümü" ? "" : theme })}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          selected
                            ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                            : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                        }`}
                      >
                        {theme}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Transport Type */}
              <div id="drawer-filter-transport">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                  <Bus className="w-4 h-4 text-amber-500" /> Ulaşım Türü
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {transportTypes.map((t, idx) => {
                    const selected = filters.transportType === t;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => onChangeFilters({ ...filters, transportType: t })}
                        className={`py-2 text-center rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          selected
                            ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                            : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hotel Luxury Quality stars */}
              <div id="drawer-filter-stars">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> Minimum Otel Kalitesi
                </label>
                <div className="flex gap-2">
                  {[null, 3, 4, 5].map((star) => (
                    <button
                      key={star ?? "all"}
                      type="button"
                      onClick={() => onChangeFilters({ ...filters, hotelStars: star })}
                      className={`flex-1 py-2 text-center rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                        filters.hotelStars === star
                          ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                          : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                      }`}
                    >
                      {star ? (
                        <>
                          <span>{star}</span>
                          <Star className="w-3.5 h-3.5 fill-current" />
                        </>
                      ) : (
                        "Tümü"
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Apply Action Button */}
            <div className="p-6 border-t border-stone-100 bg-stone-50 gap-3 flex">
              <button
                onClick={onClose}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white rounded-xl text-xs font-bold transition-all shadow-md text-center cursor-pointer"
              >
                FİLTRELERİ UYGULA
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
