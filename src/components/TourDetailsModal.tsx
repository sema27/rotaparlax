import React, { useEffect, useState } from "react";
import {
  X, MapPin, ShieldCheck, Check, XCircle, Hotel, PhoneCall, ChevronDown, MessageCircle, HelpCircle, Sparkles
} from "lucide-react";
import { motion } from "motion/react";
import { Tour } from "../types";
import { reviews } from "../data/reviews";

interface TourDetailsModalProps {
  tour: Tour;
  onClose: () => void;
  onOpenBooking: (tour: Tour) => void;
}

export default function TourDetailsModal({ tour, onClose, onOpenBooking }: TourDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<"itinerary" | "included" | "hotel" | "faq">("itinerary");
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingGuests, setBookingGuests] = useState("2");
  const [bookingDate, setBookingDate] = useState(tour.departureDate);
  const hasHotel = tour.durationNights > 0 && tour.hotel.stars > 0;
  const hotelStarsLabel = tour.hotel.name === "Karadeniz Bölge Otelleri" ? "4-5" : tour.hotel.stars;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!hasHotel && activeTab === "hotel") {
      setActiveTab("itinerary");
    }
  }, [activeTab, hasHotel]);

  // Filter reviews matching this specific tour
  const filteredReviews = reviews.filter((rev) => rev.tourName === tour.title);

  const toggleDayAccordion = (dayNum: number) => {
    setExpandedDay(expandedDay === dayNum ? null : dayNum);
  };

  const mdFormattedDate = new Date(tour.departureDate).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const faqs = [
    { q: "Kapora Bilgisi", a: "Kayıt esnasında tur fiyatının %50’si kapora olarak alınmaktadır." }
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) return;

    // Simulate database write & trigger successful response
    setIsSubmitSuccessful(true);

    // After 4 seconds, send WhatsApp message automatically or reset
    setTimeout(() => {
      const waMsg = encodeURIComponent(
        `Merhaba, ${tour.title} turlarınız için rezervasyon ön talep formu ilettim.\n\nİsim: ${bookingName}\nTelefon: ${bookingPhone}\nKişi Sayısı: ${bookingGuests}\nTarih: ${bookingDate}`
      );
      window.open(`https://wa.me/905079885414?text=${waMsg}`, "_blank");
    }, 1500);
  };

  return (
    <div
      id="tour-details-backdrop"
      className="fixed inset-0 bg-stone-900/60 backdrop-blur-md z-50 flex items-start lg:items-center justify-center p-0 sm:p-2 lg:p-6 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white text-stone-900 w-full max-w-6xl min-h-[100dvh] sm:min-h-0 sm:rounded-3xl shadow-2xl relative overflow-y-auto lg:overflow-hidden max-h-[100dvh] sm:max-h-[calc(100dvh-1rem)] lg:max-h-[92vh] flex flex-col lg:flex-row"
      >
        {/* Close Button Trigger */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 lg:top-4 lg:right-4 z-50 w-10 h-10 rounded-full bg-stone-900/85 backdrop-blur-sm hover:bg-stone-900 text-white flex items-center justify-center shadow-md cursor-pointer transition-transform"
          aria-label="Detayları kapat"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left column: Images & Tabbed Section */}
        <div className="flex-1 min-h-0 p-4 pt-5 sm:p-6 lg:p-8 space-y-5 lg:space-y-6 lg:overflow-y-auto" id="details-left-scroll">
          {/* Main Title Metadata */}
          <div className="pr-12 lg:pr-14">
            <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-[10px] tracking-wider uppercase leading-none">
              <span className="px-2.5 py-1 bg-amber-500/10 text-amber-700 rounded-lg font-bold">
                  Tur Detayları
              </span>
              <span className="px-2.5 py-1 bg-stone-100 text-stone-500 rounded-lg">
                ★ {tour.rating} Sınıfı
              </span>
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg font-bold">
                {tour.transportType} ile Ulaşım
              </span>
            </div>
            <h2 className="font-display font-bold text-xl lg:text-3xl text-stone-800 tracking-tight leading-snug break-words">
              {tour.title}
            </h2>
            <p className="text-xs text-stone-400 mt-1 flex items-start gap-1.5 font-medium leading-relaxed">
              <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" /> <span>{tour.location}</span>
            </p>
          </div>

          {/* Media Interactive Gallery */}
          <div className="space-y-2">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-stone-100 shadow-sm">
              <img
                src={tour.images[activeImageIdx]}
                alt="Active gallery preview"
                className="w-full h-full object-cover transition-all"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs text-white text-[10px] font-mono px-3 py-1 rounded">
                Fotoğraf {activeImageIdx + 1} / {tour.images.length}
              </div>
            </div>

            {tour.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                {tour.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-20 sm:w-auto sm:flex-1 flex-shrink-0 aspect-[4/3] rounded-xl overflow-hidden border-2 cursor-pointer transition-transform ${
                      activeImageIdx === idx ? "border-amber-500 scale-[1.02]" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`${idx + 1}. tur fotoğrafını göster`}
                  >
                    <img src={img} alt="Thumb option" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Premium Tab Navigation buttons */}
          <div className="border-b border-stone-200 flex gap-2 sm:gap-4 text-xs sm:text-sm font-semibold overflow-x-auto no-scrollbar">
            {[
              { id: "itinerary", label: "Tur Programı" },
              { id: "included", label: "Hizmet Verileri" },
              ...(hasHotel ? [{ id: "hotel", label: "Konaklama & Otel" }] : []),
              { id: "faq", label: "S.S.S" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 relative cursor-pointer font-bold whitespace-nowrap px-1 ${
                  activeTab === tab.id ? "text-amber-500" : "text-stone-500 hover:text-stone-800"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-amber-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div id="details-tab-content-panel">
            {/* Itinerary Timeline */}
            {activeTab === "itinerary" && (
              <div className="space-y-3.5">
                {tour.itinerary.map((item) => {
                  const expanded = expandedDay === item.day;
                  return (
                    <div
                      key={item.day}
                      className="border border-stone-150 rounded-2xl overflow-hidden bg-stone-50"
                    >
                      <button
                        onClick={() => toggleDayAccordion(item.day)}
                        className="w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-3 text-stone-800 font-bold text-sm bg-white hover:bg-amber-50/20 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 font-mono text-xs flex items-center justify-center font-bold flex-shrink-0">
                            {item.day}
                          </span>
                          <span className="min-w-0 leading-snug">
                            {item.hideDayLabel ? item.title : `${item.day}. Gün: ${item.title}`}
                          </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 flex-shrink-0 text-stone-400 transition-transform ${expanded ? "rotate-180 text-amber-500" : ""}`} />
                      </button>

                      {expanded && (
                        <div className="px-4 sm:px-6 py-4 border-t border-stone-100 text-xs lg:text-sm text-stone-600 leading-relaxed font-light">
                          {item.description}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Included / Excluded services Lists */}
            {activeTab === "included" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Dahil Olanlar */}
                <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100">
                  <h4 className="font-bold text-emerald-800 text-xs mb-3 font-mono tracking-wider uppercase flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-600" /> Fiyata Dahil Olan Hizmetler
                  </h4>
                  <ul className="space-y-2.5">
                    {tour.included.map((inc, i) => (
                      <li key={i} className="text-stone-600 text-xs flex items-start gap-2 leading-relaxed">
                        <Check className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dahil Olmayanlar */}
                <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100">
                  <h4 className="font-bold text-red-800 text-xs mb-3 font-mono tracking-wider uppercase flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-red-600" /> Fiyata Dahil Olmayan Hizmetler
                  </h4>
                  <ul className="space-y-2.5">
                    {tour.excluded.map((exc, i) => (
                      <li key={i} className="text-stone-600 text-xs flex items-start gap-2 leading-relaxed">
                        <XCircle className="w-4.5 h-4.5 text-red-400 flex-shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Hotel Accommodation Section */}
            {hasHotel && activeTab === "hotel" && (
              <div className="flex flex-col lg:flex-row gap-5 bg-stone-50 p-5 rounded-2xl border border-stone-200">
                <div className="w-full lg:w-1/3 aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 shadow-sm flex-shrink-0">
                  <img src={tour.hotel.image} alt={tour.hotel.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 flex flex-col justify-between" id="hotel-info-block">
                  <div>
                    <div className="inline-flex max-w-full items-center gap-1 bg-amber-500/10 px-2.5 py-1 rounded text-amber-700 text-[10px] font-bold font-mono tracking-wide mb-2">
                      <Hotel className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{hotelStarsLabel} Yıldızlı Seçkin Konaklama</span>
                    </div>
                    <h4 className="font-display font-semibold text-lg text-stone-850">{tour.hotel.name}</h4>
                    <p className="text-stone-500 text-xs mt-2 font-light leading-relaxed">
                      {tour.hotel.description}
                    </p>
                  </div>
                  <div className="flex items-start gap-1 text-[11px] text-stone-400 font-mono mt-3 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Güvenlik ve Hijyen Koşulları %100 Onaylıdır</span>
                  </div>
                </div>
              </div>
            )}

            {/* SSS FAQ Section */}
            {activeTab === "faq" && (
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="p-4 bg-stone-50 rounded-xl border border-stone-200 leading-relaxed text-xs lg:text-sm">
                    <h5 className="font-bold text-stone-800 flex items-center gap-1.5 mb-1.5">
                      <HelpCircle className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />
                      {faq.q}
                    </h5>
                    <p className="text-stone-600 font-light pl-6">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interactive Customer Reviews filtered */}
          <div className="border-t border-stone-150 pt-6">
            <h4 className="font-display font-semibold text-base text-stone-800 mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-amber-500" />
              Müşteri Deneyimleri ve Değerlendirmeler ({filteredReviews.length})
            </h4>
            {filteredReviews.length > 0 ? (
              <div className="space-y-3">
                {filteredReviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-150">
                    <div className="flex items-center justify-between font-medium text-xs mb-2">
                      <div className="flex items-center gap-2">
                        <img src={rev.avatar} alt={rev.author} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-stone-800">{rev.author}</p>
                          <p className="text-[10px] text-stone-400 font-mono">{rev.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded text-amber-600 font-bold">
                        <span>★</span>
                        <span>{rev.rating}</span>
                      </div>
                    </div>
                    <p className="text-stone-600 font-light text-xs leading-relaxed">
                      "{rev.comment}"
                    </p>
                    <div className="flex items-center gap-1.5 text-[9px] text-emerald-600 font-bold uppercase tracking-wider mt-2.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Gerçek Seyahat Katılımcısı</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-stone-400 italic">Genel müşteri memnuniyeti oranı: %99.4. Yakında bu tura ait özel yorumlar listelenecektir.</p>
            )}
          </div>
        </div>

        {/* Right column: Sticky Quick Booking Request Form */}
        <div
          className="w-full lg:w-[350px] bg-stone-50 border-t lg:border-t-0 lg:border-l border-stone-200 p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-6 lg:overflow-y-auto"
          id="details-right-sidebar"
        >
          <div>
            <div className="text-stone-400 font-mono text-[10px] tracking-widest uppercase mb-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span>Hemen Yer Kapın</span>
              <span className="text-red-500 font-bold">Sınırlı Kontenjan!</span>
            </div>
            <div className="flex items-end justify-between gap-3 mb-5">
              <span className="text-sm font-semibold text-stone-800">Yer Ayırtma Fiyatı:</span>
              <div className="text-right flex-shrink-0">
                {tour.oldPrice && (
                  <span className="text-xs text-stone-400 line-through">
                    {tour.oldPrice.toLocaleString("tr-TR")} TL
                  </span>
                )}
                <h3 className="text-xl lg:text-2xl font-bold text-amber-600">
                  {tour.price.toLocaleString("tr-TR")} TL
                </h3>
              </div>
            </div>

            {/* Success Booking Indicator */}
            {isSubmitSuccessful ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 border border-emerald-150 p-4 rounded-xl text-center space-y-2 mb-6"
              >
                <ShieldCheck className="w-8 h-8 text-emerald-500 mx-auto" />
                <h5 className="font-bold text-emerald-800 text-xs">Talep Başarıyla Alındı!</h5>
                <p className="text-[11px] text-emerald-600 leading-relaxed font-light">
                  WhatsApp kaydı otomatik açılıyor... Temsilcimiz 5 dakika içinde sizinle iletişime geçecektir.
                </p>
              </motion.div>
            ) : (
              /* Actual form layout */
              <form onSubmit={handleBookingSubmit} className="space-y-4" id="detail-booking-form">
                {/* Full name input */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1.5 font-mono">
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Ahmet Yılmaz"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                {/* Phone contact */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1.5 font-mono">
                    Cep Telefonunuz
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Örn: +90 5XX XXX XX XX"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                {/* Departure date */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1.5 font-mono">
                    Seyahat Tarihiniz
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                    aria-label="Seyahat kalkış tarihi bilgisini giriniz"
                  />
                </div>

                {/* Headcount */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1.5 font-mono">
                    Kişi Sayısı
                  </label>
                  <select
                    value={bookingGuests}
                    onChange={(e) => setBookingGuests(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                    aria-label="Kişi sayısını değiştiriniz"
                  >
                    <option value="1">1 Misafir</option>
                    <option value="2">2 Misafir (Önerilen)</option>
                    <option value="3">3 Misafir</option>
                    <option value="4">4 Misafir</option>
                    <option value="5+">5+ Misafir (Grup)</option>
                  </select>
                </div>

                {/* Submit trigger button */}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>ÖN REZERVASYON TALEBİ</span>
                </button>
              </form>
            )}
          </div>

          {/* Quick Info contacts indicators */}
          <div className="pt-6 border-t border-stone-200 space-y-3 text-[10px] text-stone-400 font-mono leading-relaxed">
            <p className="flex items-start gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>Depozito ve İptal Garantisi Mevcuttur</span>
            </p>
            <p className="flex items-start gap-1.5">
              <PhoneCall className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Rezervasyon: 0507 988 54 14</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
