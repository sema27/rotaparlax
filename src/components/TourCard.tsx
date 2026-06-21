import React, { useState, useEffect } from "react";
import { MapPin, Calendar, Clock, Star, Users, MessageCircle, Info, Heart, Send } from "lucide-react";
import { Tour } from "../types";

interface TourCardProps {
  key?: React.Key;
  tour: Tour;
  tourPath: string;
  onOpenDetails: (tour: Tour) => void;
  onOpenBooking: (tour: Tour) => void;
}

export default function TourCard({ tour, tourPath, onOpenDetails, onOpenBooking }: TourCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favsStr = localStorage.getItem("luxe_turkey_favorites");
    if (favsStr) {
      try {
        const favsArr = JSON.parse(favsStr) as string[];
        if (favsArr.includes(tour.id)) {
          setIsFavorite(true);
        }
      } catch (err) {
        console.error("Failed to parse favorites", err);
      }
    }
  }, [tour.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const favsStr = localStorage.getItem("luxe_turkey_favorites");
    let favsArr: string[] = [];
    if (favsStr) {
      try {
        favsArr = JSON.parse(favsStr) as string[];
      } catch (err) {
        favsArr = [];
      }
    }

    if (isFavorite) {
      favsArr = favsArr.filter((id) => id !== tour.id);
      setIsFavorite(false);
    } else {
      favsArr.push(tour.id);
      setIsFavorite(true);
    }
    localStorage.setItem("luxe_turkey_favorites", JSON.stringify(favsArr));
  };

  const calculateDiscount = () => {
    if (!tour.oldPrice) return 0;
    return Math.round(((tour.oldPrice - tour.price) / tour.oldPrice) * 100);
  };

  const discountVal = calculateDiscount();

  const formattedDepartureDate = new Date(tour.departureDate).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const whatsappMessage = encodeURIComponent(
    `Merhaba, "${tour.title}" (${tour.durationDays} Gün) hakkında detaylı bilgi almak ve yer planlaması yaptırmak istiyorum.`
  );

  return (
    <article
      id={`tour-card-${tour.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-amber-400/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      {/* Tour Card Header / Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={tour.images[0]}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Shading Top/Bottom Overlays */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

        {/* Favorite Icon */}
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md select-none hover:bg-white text-stone-600 hover:text-rose-500 active:scale-95 transition-all cursor-pointer"
          title={isFavorite ? "Favorilerden Kaldır" : "Favorilere Ekle"}
          id={`fav-btn-${tour.id}`}
          aria-label={isFavorite ? "Favorilerden Kaldır" : "Favorilere Ekle"}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`} />
        </button>

        {/* Discount Badge */}
        {discountVal > 0 && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
            FIRSAT %{discountVal} İNDİRİM
          </div>
        )}

        {/* Transport Type Indicator overlay at bottom-left */}
        <span className="absolute bottom-3 left-3 text-[10px] font-mono tracking-widest uppercase bg-stone-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded">
          {tour.transportType} ile Ulaşım
        </span>
      </div>

      {/* Tour Card Body Section */}
      <div className="flex-1 p-5 flex flex-col justify-between" id={`tour-card-body-${tour.id}`}>
        <div>
          {/* Tag Chips and Locations */}
          <div className="flex items-center justify-between gap-2 text-xs text-stone-400 font-medium mb-2.5">
            <span className="min-w-0 flex items-center gap-1 text-stone-500">
              <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              <span className="truncate">{tour.location}</span>
            </span>
            <span className="flex-shrink-0 text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 bg-stone-100 text-stone-600 rounded">
              {tour.theme}
            </span>
          </div>

          {/* Interactive Title */}
          <h3 className="mb-3 h-10 md:h-12">
            <a
              href={tourPath}
              onClick={(event) => {
                event.preventDefault();
                onOpenDetails(tour);
              }}
              className="font-display font-bold text-stone-800 text-sm md:text-base leading-snug hover:text-amber-600 transition-colors cursor-pointer line-clamp-2"
            >
              {tour.title}
            </a>
          </h3>

          {/* Parameters / Specifications */}
          <div className="grid grid-cols-2 gap-4 border-y border-stone-100 py-3 mb-4">
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <Clock className="w-4 h-4 text-stone-400" />
              <span>
                {tour.durationDays} Gün / {tour.durationNights} Gece
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <Calendar className="w-4 h-4 text-stone-400" />
              <span className="truncate" title={formattedDepartureDate}>{formattedDepartureDate}</span>
            </div>
          </div>

          {/* Capacity and Rating */}
          <div className="flex items-center justify-between mb-4">
            {/* Rating */}
            <div className="flex items-center gap-1.5" id={`rating-${tour.id}`}>
              <div className="flex items-center gap-0.5 text-amber-500">
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="text-xs font-bold text-stone-800">{tour.rating}</span>
              <span className="text-[10px] text-stone-400 font-mono">({tour.reviewsCount})</span>
            </div>

            {/* Capacity Warn Alert */}
            {tour.capacityLeft <= 4 ? (
              <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded animate-pulse">
                Son {tour.capacityLeft} Kontenjan!
              </span>
            ) : (
              <span className="text-[10px] font-medium text-stone-400 flex items-center gap-1">
                <Users className="w-3 h-3" /> Kontenjan: {tour.capacityLeft} Kişi
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Reservation Trigger Actions */}
        <div className="pt-2 border-t border-stone-100">
          <div className="items-end justify-between flex mb-4">
            <span className="text-[10px] text-stone-400 uppercase tracking-wider font-mono">
              Rezervasyon Bedeli
            </span>
            <div className="text-right">
              {tour.oldPrice && (
                <span className="text-xs text-stone-400 line-through block font-medium">
                  {tour.oldPrice.toLocaleString("tr-TR")} TL
                </span>
              )}
              <span className="text-base md:text-lg font-bold text-amber-600">
                {tour.price.toLocaleString("tr-TR")} TL{" "}
                <span className="text-[10px] text-stone-400 font-mono font-normal">
                  'den başlayan
                </span>
              </span>
            </div>
          </div>

          {/* Buttons Matrix */}
          <div className="grid grid-cols-3 gap-2">
            {/* WhatsApp ask Button */}
            <a
              href={`https://wa.me/905079885414?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ile Sor"
              className="px-2 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-600 transition-colors flex items-center justify-center"
              title="WhatsApp ile Sor"
            >
              <MessageCircle className="w-4 h-4 fill-current text-emerald-600" />
            </a>

            {/* Info detail Button */}
            <a
              href={tourPath}
              onClick={(event) => {
                event.preventDefault();
                onOpenDetails(tour);
              }}
              className="py-3 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-600 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1"
              title="Detayları Gör"
            >
              <Info className="w-4 h-4" />
              <span>Detaylar</span>
            </a>

            {/* Booking action Button */}
            <button
              onClick={() => onOpenBooking(tour)}
              className="py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-all flex items-center justify-center gap-1 shadow-sm active:scale-95 cursor-pointer"
              title="Hemen Rezervasyon Yap"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Rezerve Et</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
