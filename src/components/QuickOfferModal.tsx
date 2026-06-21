import React, { useState } from "react";
import { X, Sparkles, Send, CheckCircle2, ShieldCheck, Mail, Map, Heart, Compass, Settings } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface QuickOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickOfferModal({ isOpen, onClose }: QuickOfferModalProps) {
  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState("");
  const [theme, setTheme] = useState("");
  const [budget, setBudget] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const destinations = [
    { label: "Eskişehir Turu", val: "Eskişehir" },
    { label: "İstanbul Turu", val: "İstanbul" },
    { label: "İstanbul Adalar Turu", val: "İstanbul Adalar" },
    { label: "Karadeniz Bulut Yaylaları", val: "Karadeniz" },
    { label: "Benim İçin Özel Rota Tasarla", val: "Kişiye Özel Rota" }
  ];

  const themes = [
    { label: "Kültür, Tarih ve Arkeoloji", val: "Kültür & Tarih" },
    { label: "Doğa, Fotoğraf ve Macera", val: "Doğa & Macera" },
    { label: "Güneş, Deniz, lüks Koylar", val: "Deniz & Tatil" },
    { label: "Gurme Lezzet ve Gastronomi", val: "Gurme & Lezzet" }
  ];

  const budgets = [
    { label: "Ekonomik ve Konforlu", val: "Ekonomik" },
    { label: "Orta Segment / Butik Otel", val: "Orta Butik" },
    { label: "Seçkin Premium ve En Lüks Detaylar", val: "Premium Lüks" }
  ];

  const handleNextStep = () => {
    if (step === 1 && !destination) return;
    if (step === 2 && !theme) return;
    if (step === 3 && !budget) return;
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitted(true);

    // Automatically trigger WhatsApp preconfigured template deep link redirection
    setTimeout(() => {
      const waMessage = encodeURIComponent(
        `Merhaba, Rota Parlax World Turizm web siteniz üzerinden "Özel Seyahat Teklif Talebi" gönderdim.\n\n` +
        `• Tercih Edilen Yer: ${destination}\n` +
        `• Seyahat Konsepti: ${theme}\n` +
        `• Segment / Bütçe: ${budget}\n` +
        `• İsim Soyisim: ${name}\n` +
        `• Cep Telefonu: ${phone}\n\n` +
        `Benim için en uygun premium planlamayı ve teklif detaylarını iletmenizi rica ederim.`
      );
      window.open(`https://wa.me/905079885414?text=${waMessage}`, "_blank");
      onClose();
      // Reset values
      setStep(1);
      setDestination("");
      setTheme("");
      setBudget("");
      setName("");
      setPhone("");
      setIsSubmitted(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop visual container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/80 z-50 cursor-pointer"
            id="quick-offer-backdrop"
          />

          {/* Form wrapper popup card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-x-2 bottom-2 top-2 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col h-[90vh] sm:h-auto max-h-[600px]"
            id="quick-offer-modal"
          >
            {/* Modal header details */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-155 bg-stone-50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-500/15 text-amber-600 flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-stone-800">Kişiye Özel Premium Teklif</h3>
                  <p className="text-[10px] font-mono text-stone-400 uppercase tracking-widest leading-none mt-0.5">Adım {step} / 4</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-stone-200 text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated questionnaire content slots */}
            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between">
              {isSubmitted ? (
                /* Successful Submission screen layout */
                <div className="text-center py-8 space-y-4" id="offer-success-screen">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-stone-800">Teklif Talebiniz Hazırlandı!</h4>
                    <p className="text-stone-500 text-xs max-w-sm mx-auto leading-relaxed mt-2">
                      Bilgileriniz analiz edilmiştir. Seyahat asistanınız size en özel fırsatları sunabilmek için WhatsApp penceresini açacaktır.
                    </p>
                  </div>
                  <div className="text-[10px] text-stone-400 font-mono flex items-center justify-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Hatice Ekici Rezervasyon Asistanı</span>
                  </div>
                </div>
              ) : (
                /* Actual step panels container */
                <div className="flex-1 flex flex-col justify-between">
                  <div id="offer-steps-content">
                    {/* STEP 1: Destination Selection */}
                    {step === 1 && (
                      <div className="space-y-4">
                        <p className="text-xs text-stone-400 font-mono uppercase tracking-widest flex items-center gap-1.5">
                          <Map className="w-4 h-4 text-amber-500" /> Hayalinizdeki yer neresidir?
                        </p>
                        <h4 className="font-display font-bold text-base md:text-lg text-stone-800 leading-snug">
                          Keşfetmek, gitmek istediğiniz öncelikli destinasyonu seçiniz:
                        </h4>
                        <div className="space-y-2 pt-2">
                          {destinations.map((dest, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setDestination(dest.val)}
                              className={`w-full py-3 px-4 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex justify-between items-center ${
                                destination === dest.val
                                  ? "border-amber-500 bg-amber-50/40 text-amber-700 shadow-sm font-bold"
                                  : "border-stone-200 text-stone-700 hover:bg-stone-50"
                              }`}
                            >
                              <span>{dest.label}</span>
                              {destination === dest.val && <span className="text-amber-500">✓</span>}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Theme / Holiday concept */}
                    {step === 2 && (
                      <div className="space-y-4">
                        <p className="text-xs text-stone-400 font-mono uppercase tracking-widest flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-amber-500" /> Seyahat Tarzınız Nedir?
                        </p>
                        <h4 className="font-display font-bold text-base md:text-lg text-stone-800 leading-snug">
                          Nasıl bir seyahat konsepti hayal ediyorsunuz?
                        </h4>
                        <div className="space-y-2 pt-2">
                          {themes.map((th, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setTheme(th.val)}
                              className={`w-full py-3 px-4 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex justify-between items-center ${
                                theme === th.val
                                  ? "border-amber-500 bg-amber-50/40 text-amber-700 shadow-sm font-bold"
                                  : "border-stone-200 text-stone-700 hover:bg-stone-50"
                              }`}
                            >
                              <span>{th.label}</span>
                              {theme === th.val && <span className="text-amber-500">✓</span>}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STEP 3: Budget Range selector */}
                    {step === 3 && (
                      <div className="space-y-4">
                        <p className="text-xs text-stone-400 font-mono uppercase tracking-widest flex items-center gap-1.5">
                          <Heart className="w-4 h-4 text-amber-500" /> Kalite Segment Beklentiniz
                        </p>
                        <h4 className="font-display font-bold text-base md:text-lg text-stone-800 leading-snug">
                          Otelleriniz, ulaşımlarınız ve rehberlik detaylarınız hangi bütçede kurgulansın?
                        </h4>
                        <div className="space-y-2 pt-2">
                          {budgets.map((bg, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setBudget(bg.val)}
                              className={`w-full py-3 px-4 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex justify-between items-center ${
                                budget === bg.val
                                  ? "border-amber-500 bg-amber-50/40 text-amber-700 shadow-sm font-bold"
                                  : "border-stone-200 text-stone-700 hover:bg-stone-50"
                              }`}
                            >
                              <span>{bg.label}</span>
                              {budget === bg.val && <span className="text-amber-500">✓</span>}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STEP 4: Contact details formulation */}
                    {step === 4 && (
                      <div className="space-y-4">
                        <p className="text-xs text-stone-400 font-mono uppercase tracking-widest flex items-center gap-1.5">
                          <Mail className="w-4 h-4 text-amber-500" /> İrtibat Kaydı Oluşturun
                        </p>
                        <h4 className="font-display font-bold text-base md:text-lg text-stone-800 leading-snug">
                          Fiyat teklifi teklif dökümünü tarafınıza gönderebilmemiz için iletişim bilgilerinizi giriniz:
                        </h4>
                        <form className="space-y-3 pt-2" onSubmit={handleFormSubmit}>
                          <div>
                            <label className="block text-[10px] font-bold text-stone-550 uppercase tracking-wider mb-1 font-mono">
                              Adınız Soyadınız
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="Örn: Mehmet Can"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full h-11 px-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-stone-550 uppercase tracking-wider mb-1 font-mono">
                              Cep Telefonunuz
                            </label>
                            <input
                              type="tel"
                              required
                              placeholder="Örn: 0555 555 55 55"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full h-11 px-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                            />
                          </div>
                        </form>
                      </div>
                    )}
                  </div>

                  {/* Navigation controls next, back */}
                  <div className="flex gap-3 pt-6 border-t border-stone-100" id="offer-modal-controls">
                    {step > 1 && (
                      <button
                        onClick={handlePrevStep}
                        className="flex-1 py-3 border border-stone-200 text-stone-600 hover:text-stone-800 text-xs font-bold rounded-xl text-center cursor-pointer active:scale-95 transition-transform"
                      >
                        Geri Git
                      </button>
                    )}
                    {step < 4 ? (
                      <button
                        onClick={handleNextStep}
                        disabled={
                          (step === 1 && !destination) ||
                          (step === 2 && !theme) ||
                          (step === 3 && !budget)
                        }
                        className="flex-1 py-3 bg-amber-500 disabled:opacity-50 hover:bg-amber-600 text-white text-xs font-bold rounded-xl text-center cursor-pointer active:scale-95 transition-transform"
                      >
                        Devam Et
                      </button>
                    ) : (
                      <button
                        onClick={handleFormSubmit}
                        disabled={!name || !phone}
                        className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl text-center cursor-pointer active:scale-95 transition-transform flex items-center justify-center gap-1.5"
                      >
                        <Send className="w-4 h-4 fill-white text-amber-500" />
                        <span>Teklifi Hazırla & Yaz</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
