import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import BrandMark from "./BrandMark";

interface HeaderProps {
  onNavigate: (view: "home" | "tours" | "hakkimizda" | "iletisim", filterProps?: any) => void;
  activeView: string;
  onOpenQuickOffer: () => void;
}

type NavItem = {
  label: string;
  view: "home" | "tours" | "hakkimizda" | "iletisim";
};

const navItems: NavItem[] = [
  { label: "Ana Sayfa", view: "home" },
  { label: "Turlar", view: "tours" },
  { label: "Hakkımızda", view: "hakkimizda" },
  { label: "İletişim", view: "iletisim" }
];

const getViewPath = (view: NavItem["view"]) => {
  if (view === "tours") return "/turlar";
  if (view === "hakkimizda") return "/hakkimizda";
  if (view === "iletisim") return "/iletisim";
  return "/";
};

export default function Header({ onNavigate, activeView, onOpenQuickOffer }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, view: NavItem["view"]) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    onNavigate(view);
  };

  const shellClass = isScrolled
    ? "bg-white/92 text-stone-900 border-stone-200 shadow-[0_18px_50px_rgba(0,0,0,0.12)]"
    : "bg-stone-950/45 text-white border-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.24)]";

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-4 pt-3">
      <div
        className={`mx-auto max-w-7xl rounded-[26px] border backdrop-blur-xl transition-colors duration-300 ${shellClass}`}
        id="main-header"
      >
        <div className="flex items-center justify-between gap-3 px-4 md:px-5 py-3">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("home");
            }}
            className="flex items-center gap-3 text-left cursor-pointer shrink-0 group"
            id="header-logo-container"
            aria-label="Ana sayfaya git"
          >
            <BrandMark size="sm" />
            <div className="leading-none">
              <div className="font-display font-black tracking-[0.28em] text-[13px] md:text-sm" style={{ fontWeight: 950 }}>
                ROTA PARLAX
              </div>
              <div className="mt-1 text-[9px] md:text-[10px] uppercase tracking-[0.34em] opacity-75">
                WORLD TURİZM
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1 rounded-full p-1.5 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10" id="desktop-nav-menu">
            {navItems.map((item) => {
              const active = activeView === item.view;
              return (
                <a
                  key={item.view}
                  href={getViewPath(item.view)}
                  onClick={(event) => handleNavClick(event, item.view)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-amber-500 text-stone-950 shadow-sm"
                      : isScrolled
                        ? "text-stone-700 hover:bg-stone-100 hover:text-stone-950"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                  aria-label={item.label}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2" id="header-actions">
            <a
              href="https://wa.me/905079885414?text=Merhaba,%20turlar%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white transition-colors shadow-sm"
              id="whatsapp-header-btn"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp ile Sor</span>
            </a>

            <button
              onClick={onOpenQuickOffer}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-stone-950 transition-colors shadow-sm cursor-pointer"
              id="quick-offer-header-btn"
            >
              <span>Hemen Teklif Al</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden" id="mobile-menu-trigger-container">
            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="w-10 h-10 rounded-full border border-black/10 bg-white/70 text-stone-900 flex items-center justify-center shadow-sm cursor-pointer"
              id="mobile-drawer-toggle"
              aria-label="Menüyü Aç"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="border-t border-white/10 px-4 pb-4 pt-3 md:hidden"
              id="mobile-navigation-pane"
            >
              <div className="grid gap-2">
                {navItems.map((item) => {
                  const active = activeView === item.view;
                  return (
                    <a
                      key={item.view}
                      href={getViewPath(item.view)}
                      onClick={(event) => handleNavClick(event, item.view)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                        active ? "bg-amber-500 text-stone-950" : "bg-black/5 text-inherit"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs opacity-70">→</span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="https://wa.me/905079885414?text=Merhaba,%20turlar%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold bg-emerald-500 text-white"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  WhatsApp
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenQuickOffer();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold bg-stone-950 text-white cursor-pointer"
                >
                  Teklif Al
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.24em] opacity-70">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                <span>Hatice Ekici Rezervasyon Hattı</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
