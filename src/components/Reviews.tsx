import React from "react";
import { Star, ShieldCheck, Sparkles, Award } from "lucide-react";
import { reviews } from "../data/reviews";

export default function Reviews() {
  return (
    <section id="reviews-section" className="py-16 bg-white border-b border-stone-150">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading details */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-mono flex items-center gap-1.5 justify-center">
            <Award className="w-4 h-4" /> REEL GOOGLE MÜŞTERİ YORUMLARI
          </span>
          <h3 className="font-display font-bold text-2xl md:text-4xl text-stone-900 tracking-tight mt-2">
            Deneyimleri Katılımcılarımızdan Dinleyin
          </h3>
          <div className="h-0.5 w-12 bg-amber-500 rounded mt-4 mb-3" />
          <p className="text-stone-500 text-xs md:text-sm font-light leading-relaxed">
            Eskişehir, İstanbul, Adalar ve Karadeniz rotalarımızda misafir memnuniyetini en üst düzeyde koruyoruz. Her değerlendirme tamamen gerçektir.
          </p>
        </div>

        {/* Global overall rating banner */}
        <div className="bg-stone-50 rounded-2xl border border-stone-150 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-10 text-center md:text-left">
          <div className="space-y-1">
            <h4 className="font-display font-bold text-lg md:text-xl text-stone-800">
            Rota Parlax World Turizm Mükemmellik Skoru
            </h4>
            <p className="text-stone-500 text-xs">Toplam 1,480+ doğrulanmış misafir değerlendirmesi sonucu.</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-2">
              <span className="text-4xl font-serif font-black text-amber-500">4.9</span>
              <div>
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] text-stone-400 font-mono">GOOGLE VERIFIED RATINGS</span>
              </div>
            </div>

            <div className="h-8 w-px bg-stone-200 hidden sm:block" />

            <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-stone-600">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>%100 Memnuniyet Odaklı Destek</span>
            </div>
          </div>
        </div>

        {/* Individual Comments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="reviews-cards-holder">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-stone-50/50 p-5 rounded-2xl border border-stone-150 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Author Metadata block */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="w-9 h-9 rounded-full object-cover border border-stone-200"
                    />
                    <div>
                      <p className="font-bold text-xs text-stone-800">{rev.author}</p>
                      <span className="text-[9px] text-stone-400 font-mono tracking-wide">
                        {rev.date} paylaşıldı
                      </span>
                    </div>
                  </div>
                  {/* Rating Stars block */}
                  <div className="flex text-amber-500" id={`review-stars-${rev.id}`}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Actual Feedback comment */}
                <p className="text-stone-600 text-[11px] md:text-xs font-light leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Tagging Tour Name and verification badge */}
              <div className="border-t border-stone-150 pt-3 flex flex-col gap-1 text-[9px] mt-4 font-mono">
                <span className="text-stone-400 truncate hover:text-stone-600" title={rev.tourName}>
                  Tur: {rev.tourName}
                </span>
                <span className="flex items-center gap-1 text-emerald-600 font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" /> Doğrulanmış Katılımcı
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
