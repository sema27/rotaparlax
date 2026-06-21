import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search, SlidersHorizontal, MapPin, Grid, ShieldCheck, HelpCircle,
  Mail, Phone, Send, Clock, Star, Landmark, Award, Volume2, Users, FileText,
  ChevronLeft, ChevronRight
} from "lucide-react";

import { FilterState, Tour } from "./types";
import { tours } from "./data/tours";

// Import Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import FilterChips from "./components/FilterChips";
import DrawerFilter from "./components/DrawerFilter";
import TourCard from "./components/TourCard";
import TourDetailsModal from "./components/TourDetailsModal";
import QuickOfferModal from "./components/QuickOfferModal";
import PopularDestinations from "./components/PopularDestinations";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

const companyName = "Rota Parlax World Turizm";
const ownerName = "Hatice Ekici";
const reservationPhone = "0507 988 54 14";
const reservationPhoneWa = "905079885414";

type ViewName = "home" | "tours" | "hakkimizda" | "iletisim";

const siteUrl = "https://www.rotaparlax.com";
const viewPaths: Record<ViewName, string> = {
  home: "/",
  tours: "/turlar",
  hakkimizda: "/hakkimizda",
  iletisim: "/iletisim"
};

const tourSlugs: Record<string, string> = {
  "esk-1": "eskisehir-turu",
  "ist-1": "istanbul-turu",
  "ada-1": "istanbul-adalar-turu",
  "kar-1": "karadeniz-programi",
  "kerpe-kadinlar-plaji": "kerpe-kadinlar-plaji",
  "edirne-canakkale-1": "edirne-canakkale-turu",
  "safranbolu-amasra-1": "safranbolu-amasra-turu"
};

const slugToTourId = Object.fromEntries(
  Object.entries(tourSlugs).map(([tourId, slug]) => [slug, tourId])
);

const pageSeo: Record<ViewName, { title: string; description: string }> = {
  home: {
    title: "Sakarya Çıkışlı Turlar | Rota Parlax World Turizm",
    description:
      "Rota Parlax World Turizm ile Sakarya çıkışlı günübirlik ve konaklamalı turlar, kültür gezileri, belediye halk turları ve özel grup organizasyonları."
  },
  tours: {
    title: "Sakarya Çıkışlı Tur Programları | Rota Parlax World Turizm",
    description:
      "Sakarya Otogar hareketli Eskişehir, İstanbul, Karadeniz, Safranbolu, Amasra ve sezonluk tur programlarını inceleyin."
  },
  hakkimizda: {
    title: "Rota Parlax World Turizm Hakkında | Sakarya Tur Acentesi",
    description:
      "Hatice Ekici yönetimindeki Rota Parlax World Turizm'in Sakarya çıkışlı kültür, okul, belediye ve özel grup turlarındaki hizmet yaklaşımını keşfedin."
  },
  iletisim: {
    title: "Rota Parlax İletişim | Sakarya Tur Rezervasyon",
    description:
      "Sakarya çıkışlı tur rezervasyonu ve özel grup organizasyonu için Rota Parlax World Turizm ile telefon veya WhatsApp üzerinden iletişime geçin."
  }
};

const normalizePath = (path: string) => {
  const cleanPath = path.replace(/\/+$/, "");
  return cleanPath || "/";
};

const getRouteFromPath = (path: string): { view: ViewName; tourSlug?: string } => {
  const cleanPath = normalizePath(path);
  const tourMatch = cleanPath.match(/^\/turlar\/([^/]+)$/);

  if (tourMatch) return { view: "tours", tourSlug: decodeURIComponent(tourMatch[1]) };
  if (cleanPath === "/turlar") return { view: "tours" };
  if (cleanPath === "/hakkimizda") return { view: "hakkimizda" };
  if (cleanPath === "/iletisim") return { view: "iletisim" };
  return { view: "home" };
};

const getTourPath = (tour: Tour) => `/turlar/${tourSlugs[tour.id] ?? tour.id}`;

const findTourBySlug = (slug?: string) => {
  if (!slug) return null;
  const tourId = slugToTourId[slug] ?? slug;
  return tours.find((tour) => tour.id === tourId) ?? null;
};

const initialFilters: FilterState = {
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
};

export default function App() {
  const initialRoute = getRouteFromPath(window.location.pathname);
  const [currentView, setCurrentView] = useState<ViewName>(initialRoute.view);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(() => findTourBySlug(initialRoute.tourSlug));
  const [bookingTour, setBookingTour] = useState<Tour | null>(null);
  const [isQuickOfferOpen, setIsQuickOfferOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [activeAboutImage, setActiveAboutImage] = useState(0);
  const aboutImages = [
    "/tours/hakkimizda/hakkimizda-1.jpeg",
    "/tours/hakkimizda/hakkimizda-2.jpeg",
    "/tours/hakkimizda/hakkimizda-3.jpeg"
  ];

  const showPreviousAboutImage = () => {
    setActiveAboutImage((current) => (current === 0 ? aboutImages.length - 1 : current - 1));
  };

  const showNextAboutImage = () => {
    setActiveAboutImage((current) => (current === aboutImages.length - 1 ? 0 : current + 1));
  };

  // Instant messaging state inside contact page
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isContactSuccess, setIsContactSuccess] = useState(false);

  useEffect(() => {
    const scrollFrame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });

    return () => window.cancelAnimationFrame(scrollFrame);
  }, [currentView]);

  const pushPath = (path: string) => {
    if (normalizePath(window.location.pathname) !== normalizePath(path)) {
      window.history.pushState({}, "", path);
    }
  };

  const navigateToView = (view: ViewName, extraProps?: Partial<FilterState>) => {
    setCurrentView(view);
    setSelectedTour(null);
    if (extraProps) {
      setFilters((f) => ({ ...f, ...extraProps }));
    }
    pushPath(viewPaths[view]);
  };

  const openTourDetails = (tour: Tour) => {
    setCurrentView("tours");
    setSelectedTour(tour);
    pushPath(getTourPath(tour));
  };

  const closeTourDetails = () => {
    setSelectedTour(null);
    if (normalizePath(window.location.pathname).startsWith("/turlar/")) {
      pushPath(viewPaths.tours);
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const route = getRouteFromPath(window.location.pathname);
      setCurrentView(route.view);
      setSelectedTour(findTourBySlug(route.tourSlug));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const tourSeo = selectedTour
      ? {
          title: `${selectedTour.title} | Sakarya Çıkışlı Tur | ${companyName}`,
          description: `${selectedTour.location} rotalı ${selectedTour.durationDays} gün ${selectedTour.durationNights} gece tur programı. Detaylı bilgi ve rezervasyon için ${companyName}.`,
          url: `${siteUrl}${getTourPath(selectedTour)}`
        }
      : null;

    const seo = tourSeo ?? {
      ...pageSeo[currentView],
      url: `${siteUrl}${viewPaths[currentView]}`
    };

    document.title = seo.title;

    const setMeta = (selector: string, value: string) => {
      const meta = document.head.querySelector<HTMLMetaElement>(selector);
      if (meta) meta.content = value;
    };

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = seo.url;

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', seo.url);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
  }, [currentView, selectedTour]);

  // Global filters synchronization handler
  const handleSetFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleUpdatePartialFilters = (partial: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
    navigateToView("tours");
  };

  const handleSelectTagFromChips = (tag: string) => {
    setFilters((prev) => ({ ...prev, tag }));
  };

  // Filter tours list based on active options
  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      // 1. Search Query match (title, location, region)
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchTitle = tour.title.toLowerCase().includes(query);
        const matchLoc = tour.location.toLowerCase().includes(query);
        const matchReg = tour.region.toLowerCase().includes(query);
        const matchCity = tour.city.toLowerCase().includes(query);
        if (!matchTitle && !matchLoc && !matchReg && !matchCity) {
          return false;
        }
      }

      // 2. Category match
      if (filters.category !== "Tümü" && tour.category !== filters.category) {
        return false;
      }

      // 3. WhatsApp Chip Tag match
      if (filters.tag !== "Tümü") {
        const hasTag = tour.tags.includes(filters.tag) || tour.location.toLowerCase().includes(filters.tag.toLowerCase());
        if (!hasTag) return false;
      }

      // 4. Region match
      if (filters.region !== "Tümü" && tour.region !== filters.region) {
        return false;
      }

      // 5. Country match
      if (filters.country !== "Tümü" && tour.country !== filters.country) {
        return false;
      }

      // 6. Max Budget price matches
      if (tour.price > filters.priceMax) {
        return false;
      }

      // 7. Days selection matches
      if (filters.durationDays.length > 0 && !filters.durationDays.includes(tour.durationDays)) {
        return false;
      }

      // 8. Theme/Concept matches
      if (filters.theme && tour.theme !== filters.theme) {
        return false;
      }

      // 9. Transport type matches
      if (filters.transportType !== "Tümü" && tour.transportType !== filters.transportType) {
        return false;
      }

      // 10. Star ratings matches
      if (filters.hotelStars !== null && tour.hotel.stars < filters.hotelStars) {
        return false;
      }

      // 11. Start date matches
      if (filters.startDate && tour.departureDate < filters.startDate) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  const handleDestinationShortSelect = (destName: string) => {
    setFilters({
      ...initialFilters,
      tag: destName
    });
    navigateToView("tours");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone) return;
    setIsContactSuccess(true);
    setTimeout(() => {
      const waMsg = encodeURIComponent(
        `Merhaba, ${companyName} web siteniz üzerinden mesaj bıraktım.\n\nİsim: ${contactName}\nTelefon: ${contactPhone}\nMesajım: ${contactMessage}`
      );
      window.open(`https://wa.me/${reservationPhoneWa}?text=${waMsg}`, "_blank");
      setContactName("");
      setContactPhone("");
      setContactMessage("");
      setIsContactSuccess(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans flex flex-col justify-between overflow-x-hidden">
      
      {/* Dynamic Header */}
      <Header
        activeView={currentView}
        onNavigate={(view, extraProps) => {
          navigateToView(view, extraProps);
        }}
        onOpenQuickOffer={() => setIsQuickOfferOpen(true)}
      />

      {/* Main Responsive Views */}
      <main className="flex-grow pt-[70px]">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: HOME PAGE ROUTE */}
          {currentView === "home" && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-0"
              id="view-home-route"
            >
              {/* Immersive Hero with embedded smart finder */}
              <Hero onSearch={handleUpdatePartialFilters} />

              {/* Popular Destinations Cards Grid Section */}
              <PopularDestinations onSelectDestination={handleDestinationShortSelect} />

              {/* Featured / Best Seller Highlight Tures list */}
              <section id="featured-tours-section" className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-mono">
                      ★ SEÇKİN POPÜLER ROTAMIZ
                    </span>
                    <h3 className="font-display font-bold text-2xl md:text-4xl text-stone-900 tracking-tight mt-2">
                      En Çok İlgi Gören Premium Turlar
                    </h3>
                    <div className="h-0.5 w-12 bg-amber-500 rounded mt-4 mb-3" />
                    <p className="text-stone-500 text-xs md:text-sm font-light">
                      {companyName} tarafından özenle hazırlanan, konaklama ve güzergah kalitesi test edilmiş en seçkin turları.
                    </p>
                  </div>

                  {/* Highlights Grid tours map */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="featured-home-tours">
                    {tours.slice(0, 3).map((tour) => (
                      <TourCard
                        key={tour.id}
                        tour={tour}
                        tourPath={getTourPath(tour)}
                        onOpenDetails={openTourDetails}
                        onOpenBooking={(t) => {
                          openTourDetails(t);
                        }}
                      />
                    ))}
                  </div>

                  <div className="text-center mt-12">
                    <button
                      onClick={() => {
                        handleResetFilters();
                        navigateToView("tours");
                      }}
                      className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white transition-all text-xs font-bold rounded-xl cursor-pointer shadow-sm active:scale-95"
                    >
                      TÜM PREMIUM LÜKS TURLARI LİSTELE
                    </button>
                  </div>
                </div>
              </section>

              {/* Google lookalike Verfied Reviews Slider */}
              <Reviews />

            </motion.div>
          )}

          {/* VIEW 2: TOURS EXPLORE LIST VIEW ROUTE */}
          {currentView === "tours" && (
            <motion.div
              key="tours-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-0"
              id="view-tours-route"
            >
              {/* Header Title strip */}
              <div className="py-12 bg-stone-900 text-white text-center relative select-none">
                <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-stone-950/80 to-transparent pointer-events-none" />
                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 font-mono tracking-widest uppercase px-3 py-1 rounded-full">
                    Kişiye Özel Rota Planlamaları
                  </span>
                  <h2 className="font-display font-bold text-2xl md:text-4xl text-stone-100">
                    Premium Sezonluk Turlarımız
                  </h2>
                  <p className="text-xs text-stone-400 font-light max-w-lg mx-auto">
                    Kritere uyan lüks turlarımızı listeleyin, yerinizi %30 ön ödeme güvencesi ve 7/24 asistan desteğiyle rezerve edin.
                  </p>
                </div>
              </div>

              {/* Sticky rounded chips filter bar */}
              <FilterChips
                selectedTag={filters.tag}
                onSelectTag={handleSelectTagFromChips}
              />

              {/* Listing grid structure */}
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
                {/* Search Bar & Advanced filters drawer trigger */}
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-8 pb-4 border-b border-stone-200">
                  <h4 className="text-xs md:text-sm text-stone-500 font-bold font-mono tracking-wide">
                    TOPLAM <span className="text-amber-500">{filteredTours.length}</span> EN ÇOK SATAN TUR BULUNDU
                  </h4>

                  <div className="flex gap-2 w-full sm:w-auto">
                    {/* Inline small input filter */}
                    <div className="relative flex-1 sm:w-60">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type="text"
                        placeholder="Şehir, kelime ara..."
                        value={filters.searchQuery}
                        onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                        className="w-full h-10 pl-9 pr-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
                        aria-label="Turlarda genel kelime arayınız"
                      />
                    </div>

                    {/* Advanced filter triggers side Drawer */}
                    <button
                      onClick={() => setIsDrawerOpen(true)}
                      className="py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 font-bold text-xs text-white transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                      title="Gelişmiş Filtrelemeyi Aç"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>Filtrele</span>
                    </button>
                  </div>
                </div>

                {/* Listing Results */}
                {filteredTours.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="tours-explore-list">
                    {filteredTours.map((tour) => (
                      <TourCard
                        key={tour.id}
                        tour={tour}
                        tourPath={getTourPath(tour)}
                        onOpenDetails={openTourDetails}
                        onOpenBooking={(t) => {
                          openTourDetails(t);
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  /* Fallback when no tours matched */
                  <div className="py-16 text-center space-y-4 max-w-sm mx-auto" id="fallback-no-tours">
                    <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mx-auto text-xl font-bold">
                      ✕
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-lg text-stone-800">Uyumlu Tur Bulunamadı</h4>
                      <p className="text-stone-500 text-xs font-light mt-1.5 leading-relaxed">
                        Seçmiş olduğunuz bütçe, tarihler veya etiket filtrelerine ait aktif tur bulunmamaktadır. Filtreleri temizleyerek tüm seçenekleri görebilirsiniz.
                      </p>
                    </div>
                    <button
                      onClick={handleResetFilters}
                      className="py-3 px-6 bg-amber-500 text-white rounded-xl text-xs font-bold shadow cursor-pointer hover:bg-amber-600 transition-all active:scale-95"
                    >
                      Filtreleri Sıfırla & Listele
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* VIEW 3: HAKKIMIZDA (ABOUT US) ROUTE */}
          {currentView === "hakkimizda" && (
            <motion.div
              key="hakkimizda-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="py-16 bg-white"
              id="view-about-route"
            >
              <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-10 leading-relaxed font-light text-stone-600 text-xs md:text-sm">
                
                {/* Header title */}
                <div className="text-center">
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-mono">
                    ★ BİR BAŞARI ÖYKÜSÜ
                  </span>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-stone-900 mt-2">
                    {companyName}
                  </h2>
                  <div className="h-0.5 w-12 bg-amber-500 rounded mx-auto mt-4" />
                </div>

                <div className="relative aspect-[21/9] rounded-2xl overflow-hidden shadow-sm bg-stone-100 select-none group">
                  {aboutImages.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${companyName} başarı öyküsü ${index + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover ${index === 1 ? "object-[center_70%]" : "object-center"} filter brightness-90 transition-opacity duration-500 ${
                        activeAboutImage === index ? "opacity-100" : "opacity-0"
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  ))}

                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/35 via-transparent to-transparent pointer-events-none" />

                  <button
                    type="button"
                    onClick={showPreviousAboutImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-stone-800 shadow-md flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Önceki fotoğraf"
                    title="Önceki fotoğraf"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={showNextAboutImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-stone-800 shadow-md flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Sonraki fotoğraf"
                    title="Sonraki fotoğraf"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
                    {aboutImages.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setActiveAboutImage(index)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          activeAboutImage === index ? "w-8 bg-amber-500" : "w-2 bg-white/80 hover:bg-white"
                        }`}
                        aria-label={`${index + 1}. fotoğrafa geç`}
                      />
                    ))}
                  </div>
                </div>

                {/* Subtitle bio text */}
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-stone-850">Biz Kimiz?</h3>
                  <p>
                    {companyName}, kurulduğu ilk günden bu yana turizm sektöründe kalite çıtasını yukarılara taşıyan, her misafirini özenle ağırlayan bir seyahat markasıdır.
                  </p>
                  <p>
                    Sahibi: {ownerName}
                  </p>
                  <p>
                    Eskişehir'in renkli sokaklarından İstanbul'un kıyı siluetine, Adalar'ın ferah vapur rotalarından Karadeniz'in yayla manzaralarına kadar planladığımız tüm gezilerimizde misafir konforunu merkeze alıyoruz. Tur esnasında kullandığımız araçlar konforlu, konaklamalar ise seçkin bölge otellerinden oluşmaktadır.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-display font-bold text-base text-stone-850">Okul ve Eğitim Turları</h3>
                  <p>
                    Öğrencilerimiz için güvenliği en üst düzeyde tutan, eğitici ve keyifli okul gezileri düzenliyoruz. Gençlerimizin güvenli ulaşımı ve konforlu seyahat deneyimi, tüm eğitim turlarımızda önceliğimizdir.
                  </p>
                </div>

                {/* Values columns highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  <div className="p-5 bg-stone-50 rounded-2xl border border-stone-150 space-y-2">
                    <h4 className="font-display font-semibold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-5 h-5 text-amber-500" /> %100 Memnuniyet Garantisi
                    </h4>
                    <p className="text-xs leading-relaxed text-stone-500">
                      Turlarımızda en ufak olumsuzluğa yer vermemek adına tüm rehber listemizi kokartlı en üst düzey profesyoneller arasından kuruyoruz.
                    </p>
                  </div>

                  <div className="p-5 bg-stone-50 rounded-2xl border border-stone-150 space-y-2">
                    <h4 className="font-display font-semibold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-5 h-5 text-emerald-500" /> Rezervasyon Güvencesi
                    </h4>
                    <p className="text-xs leading-relaxed text-stone-500">
                      Rezervasyonlarınız {ownerName} tarafından takip edilir ve kapora ile yeriniz güvence altına alınır.
                    </p>
                  </div>

                  <div className="p-5 bg-stone-50 rounded-2xl border border-stone-150 space-y-2">
                    <h4 className="font-display font-semibold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Landmark className="w-5 h-5 text-amber-500" /> Belediye Halk Turları
                    </h4>
                    <p className="text-xs leading-relaxed text-stone-500">
                      Belediyeler için halka açık kültür, gezi ve sosyal etkinlik turlarını planlı, güvenli ve konforlu ulaşım hizmetiyle organize ediyoruz.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-150 text-center text-[10px] text-stone-400 font-mono uppercase">
                  <span>GÜVENİNİZ BİZİM EN BÜYÜK SERMAYEMİZDİR • SEYAHAT SEVERLERİN ORTAK ADRESİ</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 4: ILETISIM (CONTACT) VIEW ROUTE */}
          {currentView === "iletisim" && (
            <motion.div
              key="iletisim-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="py-16 bg-white"
              id="view-contact-route"
            >
              <div className="max-w-5xl mx-auto px-4 md:px-8">
                
                {/* Header titles */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-mono">
                    ★ KESİNTİSİZ 7/24 İLETİŞİM HATLARI
                  </span>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-stone-900 mt-2">
                    Bizimle İletişime Geçin
                  </h2>
                  <div className="h-0.5 w-12 bg-amber-500 rounded mx-auto mt-4" />
                  <p className="text-stone-500 text-xs md:text-sm font-light mt-3 leading-relaxed">
                    Aklınıza takılan sorular, grup indirimleri, özel grup turları ile ilgili sorularınız için iletişime geçebilir veya ofisimizi ziyaret edebilirsiniz.
                  </p>
                </div>

                {/* Content columns split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                  
                  {/* Left column info cards details */}
                  <div className="space-y-6" id="contact-info-cards">
                    {/* Phone card */}
                    <div className="p-6 bg-stone-50 rounded-2xl border border-stone-150 space-y-2 flex items-start gap-4">
                      <div className="p-3 bg-amber-500/10 text-amber-700 rounded-xl">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-semibold text-stone-850 text-sm">Çağrı Merkezi Telefonu</h4>
                        <p className="text-stone-600 text-xs font-bold mt-1">{reservationPhone}</p>
                        <p className="text-stone-400 text-[10px] uppercase font-mono mt-0.5">Hafta içi & Hafta sonu: 09:00 - 22:00</p>
                      </div>
                    </div>

                    {/* Email card */}
                    <div className="p-6 bg-stone-50 rounded-2xl border border-stone-150 space-y-2 flex items-start gap-4">
                      <div className="p-3 bg-emerald-55/15 text-emerald-700 rounded-xl">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-semibold text-stone-850 text-sm">Resmi Email Yazışmaları</h4>
                        <p className="text-stone-600 text-xs font-bold mt-1">rotaparlax@gmail.com</p>
                        <p className="text-stone-400 text-[10px] uppercase font-mono mt-0.5">Tüm teklif yanıtları 24 saat içinde yanıtlanır</p>
                      </div>
                    </div>

                    {/* Maps location card */}
                    <div className="p-6 bg-stone-50 rounded-2xl border border-stone-150 space-y-2 flex items-start gap-4">
                      <div className="p-3 bg-blue-50/20 text-blue-600 rounded-xl">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-semibold text-stone-850 text-sm">Merkez Ofis Adresimiz</h4>
                        <p className="text-stone-500 text-xs font-light mt-1.5 leading-relaxed pr-2">
                          Sakarya Serdivan Bahçelievler Mahallesi Demirciler Sokak Çağer İş Merkezi
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right column Form interactive */}
                  <div className="bg-stone-50 p-6 md:p-8 rounded-3xl border border-stone-150 shadow-sm" id="contact-form-block">
                    {isContactSuccess ? (
                      <div className="text-center py-10 space-y-3">
                        <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto" />
                        <h5 className="font-display font-bold text-lg text-stone-800">Mesajınız Gönderiliyor...</h5>
                        <p className="text-stone-505 text-xs max-w-sm mx-auto font-light leading-relaxed">
                          Yönlendirilen WhatsApp penceresi üzerinden bize anında mesajınızı iletebilirsiniz. Destek ekibimiz hemen sizinle olacaktır.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-4" id="corporate-contact-form">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1.5 font-mono">
                            Adınız Soyadınız
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Örn: Ahmet Can"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="w-full h-11 px-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1.5 font-mono">
                            Cep Telefonunuz
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="Örn: 0555 XXX XX XX"
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            className="w-full h-11 px-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1.5 font-mono">
                            Sorunuz / Özel İstekleriniz
                          </label>
                          <textarea
                            rows={4}
                            required
                            placeholder="Örn: Balayı turları hakkında detaylı bilgi ve özel fiyat listesi rica ediyorum..."
                            value={contactMessage}
                            onChange={(e) => setContactMessage(e.target.value)}
                            className="w-full p-3 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed pr-2"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Send className="w-4 h-4 fill-white text-amber-500" />
                          <span>MESAJI WHATSAPP İLE GÖNDER</span>
                        </button>
                      </form>
                    )}
                  </div>

                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Global Modals & Drawers */}
      <AnimatePresence>
        {/* Advanced Filters sliding drawer side panel */}
        {isDrawerOpen && (
          <DrawerFilter
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            filters={filters}
            onChangeFilters={handleSetFilters}
          />
        )}

        {/* Selected Tour Detailed overlay popup */}
        {selectedTour && (
          <TourDetailsModal
            tour={selectedTour}
            onClose={closeTourDetails}
            onOpenBooking={(t) => {
              setBookingTour(t);
            }}
          />
        )}

        {/* Personalized Questionnaire sales modal popup */}
        {isQuickOfferOpen && (
          <QuickOfferModal
            isOpen={isQuickOfferOpen}
            onClose={() => setIsQuickOfferOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Dynamic Corporate Footer */}
        <Footer
          onNavigate={(view) => {
            navigateToView(view);
          }}
        />
    </div>
  );
}
