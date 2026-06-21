import React, { useState } from "react";
import { ShieldCheck, Mail, MapPin, Phone, MessageCircle, Instagram, Heart, Star, Sparkles, Send } from "lucide-react";
import BrandMark from "./BrandMark";

interface FooterProps {
  onNavigate: (view: "home" | "tours" | "hakkimizda" | "iletisim") => void;
}

type ViewName = "home" | "tours" | "hakkimizda" | "iletisim";

const getViewPath = (view: ViewName) => {
  if (view === "tours") return "/turlar";
  if (view === "hakkimizda") return "/hakkimizda";
  if (view === "iletisim") return "/iletisim";
  return "/";
};

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setTimeout(() => {
      setEmail("");
      setSuccess(false);
    }, 3000);
  };

  return (
    <footer id="main-footer" className="bg-stone-950 text-stone-400 pt-16 pb-8 border-t border-stone-900 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand identity */}
        <div className="space-y-4" id="footer-branding">
          <a
            href="/"
            className="flex items-center gap-2 cursor-pointer"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("home");
            }}
          >
            <BrandMark size="sm" />
            <div>
              <h2 className="font-display font-bold tracking-widest text-lg text-white leading-none">
                ROTA PARLAX
              </h2>
              <p className="text-[9px] font-mono tracking-widest uppercase text-amber-500 mt-0.5">
                WORLD TURİZM
              </p>
            </div>
          </a>
          <p className="text-xs font-light text-stone-500 leading-relaxed pr-2">
            Kültür, inanç, tarih, eğitim ve eğlence turları ile tüm seyahat deneyimlerinize değer katan profesyonel seyahat markası.
          </p>
          <div className="flex items-start gap-2 text-[10px] text-stone-500 font-mono uppercase">
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            <div className="leading-relaxed">
              <p>Hatice Ekici</p>
              <p>Türsab No: 18363</p>
            </div>
          </div>
        </div>

        {/* Navigation columns */}
        <div className="space-y-3" id="footer-navigation">
          <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider">Hızlı Menü</h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <a href={getViewPath("home")} onClick={(event) => { event.preventDefault(); onNavigate("home"); }} className="hover:text-amber-500 transition-colors cursor-pointer">
                Ana Sayfa
              </a>
            </li>
            <li>
              <a href={getViewPath("tours")} onClick={(event) => { event.preventDefault(); onNavigate("tours"); }} className="hover:text-amber-500 transition-colors cursor-pointer">
                Turlar
              </a>
            </li>
            <li>
              <a href={getViewPath("hakkimizda")} onClick={(event) => { event.preventDefault(); onNavigate("hakkimizda"); }} className="hover:text-amber-500 transition-colors cursor-pointer">
                Hakkımızda
              </a>
            </li>
            <li>
              <a href={getViewPath("iletisim")} onClick={(event) => { event.preventDefault(); onNavigate("iletisim"); }} className="hover:text-amber-500 transition-colors cursor-pointer">
                İletişim & Ofisimiz
              </a>
            </li>
          </ul>
        </div>

        {/* Contact information details */}
        <div className="space-y-3" id="footer-contacts">
          <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider">İletişim & Ofis</h4>
          <ul className="space-y-3 text-xs leading-relaxed font-light text-stone-500">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Sakarya Serdivan Bahçelievler Mahallesi Demirciler Sokak Çağer İş Merkezi</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>0507 988 54 14</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 fill-current" />
              <a
                href="https://wa.me/905079885414?text=Merhaba"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-500 transition-colors"
              >
                7/24 WhatsApp Rezervasyon
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-pink-500 flex-shrink-0" />
              <a
                href="https://www.instagram.com/rotaparlax_world/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition-colors"
              >
                rotaparlax_world
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter subscription form */}
        <div className="space-y-3" id="footer-newsletter">
          <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider">Bülten Aboneliği</h4>
          <p className="text-xs text-stone-500 font-light leading-relaxed">
            Sezon açılışları, son dakika balayı kontenjanları ve özel indirim kodları e-postanıza gelsin.
          </p>

          {success ? (
            <div className="p-3 bg-stone-900 border border-stone-800 rounded-xl text-center text-xs font-bold text-amber-500 animate-pulse">
              Başarıyla Abone Oldunuz!
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="E-posta Adresiniz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-10 px-3.5 bg-stone-900/60 border border-stone-800 rounded-xl text-xs font-medium text-white placeholder-stone-600 focus:outline-none focus:ring-1 focus:ring-amber-500"
                aria-label="Bülten e-posta adresi giriniz"
              />
              <button
                type="submit"
                className="h-10 px-4 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center"
                aria-label="Abone Ol"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer copyright section and certificates */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-stone-900 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
        <div className="space-y-1">
          <p className="text-[10px] text-stone-600 font-mono uppercase tracking-wider">
            © {new Date().getFullYear()} ROTA PARLAX WORLD TURİZM. TÜM HAKLARI SAKLIDIR.
          </p>
          <p className="text-[10px] text-stone-600 font-mono tracking-wider">
            Web sitesi Tuğba Sümer ve Sema Nur Şakar tarafından hazırlanmıştır.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2 items-center justify-center text-[10px] font-mono text-stone-600 uppercase tracking-widest">
          <span className="hover:text-stone-400 cursor-pointer">Mesafeli Satış Sözleşmesi</span>
          <span>•</span>
          <span className="hover:text-stone-400 cursor-pointer">Kullanım Şartları</span>
          <span>•</span>
          <span className="hover:text-stone-400 cursor-pointer">KVKK Aydınlatma Metni</span>
        </div>
      </div>
    </footer>
  );
}
