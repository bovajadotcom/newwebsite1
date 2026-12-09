import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle, AlertCircle, Navigation } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useState, useRef } from "react";
import { submitLead } from "@/lib/submitLead";
import { LanguageSelector, type PreferredLanguage, langFromLocale } from "@/components/LanguageSelector";
import { ConsentCheckbox } from "@/components/ConsentCheckbox";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const { t, lang } = useLanguage();
  const officeLabel = lang === "ru" ? "Наш офис" : lang === "pl" ? "Nasze biuro" : lang === "lt" ? "Mūsų biuras" : "Our office";
  const parkingLabel = lang === "ru" ? "Автопаркинг в Европе" : lang === "pl" ? "Parking samochodowy w Europie" : lang === "lt" ? "Automobilių aikštelė Europoje" : "European car parking";
  const locationsBadge = lang === "ru" ? "Наши локации" : lang === "pl" ? "Nasze lokalizacje" : lang === "lt" ? "Mūsų vietos" : "Our locations";
  const locationsTitle = lang === "ru" ? "Офис и автопаркинг" : lang === "pl" ? "Biuro i parking" : lang === "lt" ? "Biuras ir automobilių aikštelė" : "Office & car parking";
  const locationsDescription = lang === "ru"
    ? "Наш офис находится в Витебске, а автомобили в Европе можно посмотреть на автопаркинге в Вильнюсе."
    : lang === "pl"
      ? "Nasze biuro znajduje się w Witebsku, a samochody w Europie można obejrzeć na parkingu w Wilnie."
      : lang === "lt"
        ? "Mūsų biuras yra Vitebske, o automobilius Europoje galima apžiūrėti aikštelėje Vilniuje."
        : "Our office is in Vitebsk, while vehicles in Europe can be viewed at our car parking in Vilnius.";
  const [status, setStatus] = useState<Status>("idle");
  const [prefLang, setPrefLang] = useState<PreferredLanguage>(() => langFromLocale(lang));
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const nameRef    = useRef<HTMLInputElement>(null);
  const phoneRef   = useRef<HTMLInputElement>(null);
  const emailRef   = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) { setConsentError(true); return; }
    setStatus("loading");
    try {
      await submitLead({
        formName: "Main Contact Form",
        name: nameRef.current?.value,
        phone: phoneRef.current?.value,
        email: emailRef.current?.value,
        subject: subjectRef.current?.value,
        message: messageRef.current?.value,
        preferredLanguage: prefLang,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="pt-20 pb-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-brand-black mb-6">{t("contact.title")}</h1>
          <p className="text-xl text-muted-foreground">{t("contact.sub")}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-card border border-border/50 rounded-xl">
                <Phone className="text-primary mb-4" size={24} />
                <h3 className="text-brand-black font-bold mb-2">{t("contact.phone")}</h3>
                <a href="tel:+48512698857" className="text-muted-foreground hover:text-primary transition-colors">+48 512 698 857</a>
              </div>
              <div className="p-6 bg-card border border-border/50 rounded-xl">
                <Mail className="text-primary mb-4" size={24} />
                <h3 className="text-brand-black font-bold mb-2">{t("contact.email")}</h3>
                <a href="mailto:vineurocar@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-sm break-all">vineurocar@gmail.com</a>
              </div>
              <div className="p-6 bg-card border border-border/50 rounded-xl">
                <MapPin className="text-primary mb-4" size={24} />
                <h3 className="text-brand-black font-bold mb-2">{officeLabel}</h3>
                <p className="text-muted-foreground text-sm">Vitebsk, Belarus</p>
              </div>
              <div className="p-6 bg-card border border-border/50 rounded-xl">
                <MapPin className="text-primary mb-4" size={24} />
                <h3 className="text-brand-black font-bold mb-2">{parkingLabel}</h3>
                <p className="text-muted-foreground text-sm">
                  <span className="text-brand-black font-semibold">Gariūnai Car Market</span><br />
                  Site 309A<br />
                  Gariūnų g. 49<br />
                  Vilnius, 02300 Vilniaus m. sav.<br />
                  Lithuania
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="https://wa.me/48512698857" target="_blank" rel="noreferrer"
                className="flex-1 py-3 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 rounded font-medium flex items-center justify-center gap-2 hover:bg-[#25D366]/20 transition-colors">
                <MessageCircle size={18} /> WhatsApp
              </a>
              <a href="https://t.me/vineurocarmanager" target="_blank" rel="noreferrer"
                className="flex-1 py-3 bg-[#0088cc]/10 text-[#0088cc] border border-[#0088cc]/20 rounded font-medium flex items-center justify-center gap-2 hover:bg-[#0088cc]/20 transition-colors">
                <MessageCircle size={18} /> Telegram
              </a>
              <a href="viber://chat?number=%2B48512698857"
                className="flex-1 py-3 bg-[#7360F2]/10 text-[#7360F2] border border-[#7360F2]/20 rounded font-medium flex items-center justify-center gap-2 hover:bg-[#7360F2]/20 transition-colors">
                <MessageCircle size={18} /> Viber
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 rounded-xl bg-card border border-border/50"
          >
            <h3 className="text-2xl font-bold text-brand-black mb-6">{t("contact.sendMessage")}</h3>

            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                  <CheckCircle className="text-green-400" size={28} />
                </div>
                <p className="text-brand-black font-bold text-lg">{t("form.thankYou")}</p>
                <p className="text-muted-foreground text-center text-sm">{t("form.successSub")}</p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                {status === "error" && (
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    <AlertCircle size={16} />
                    {t("form.errorMsg")}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">{t("form.name")}</label>
                    <input ref={nameRef} type="text" className="w-full bg-input border border-border rounded px-4 py-3 text-brand-black focus:border-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">{t("form.phone")}</label>
                    <input ref={phoneRef} type="text" className="w-full bg-input border border-border rounded px-4 py-3 text-brand-black focus:border-primary outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">{t("form.email")}</label>
                  <input ref={emailRef} type="email" className="w-full bg-input border border-border rounded px-4 py-3 text-brand-black focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">{t("contact.subject")}</label>
                  <input ref={subjectRef} type="text" className="w-full bg-input border border-border rounded px-4 py-3 text-brand-black focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">{t("form.message")}</label>
                  <textarea ref={messageRef} rows={5} className="w-full bg-input border border-border rounded px-4 py-3 text-brand-black focus:border-primary outline-none resize-none" />
                </div>
                <LanguageSelector value={prefLang} onChange={setPrefLang} />
                <ConsentCheckbox checked={consent} onChange={(v) => { setConsent(v); if (v) setConsentError(false); }} showError={consentError} />
                <button
                  type="submit"
                  disabled={status === "loading" || !consent}
                  className="w-full py-4 bg-primary text-white font-bold rounded hover:bg-primary/90 transition-all disabled:opacity-60"
                >
                  {status === "loading" ? t("form.sending") : t("form.send")}
                </button>
              </form>
            )}
          </motion.div>
        </div>

        <div className="relative mt-20 mb-20 max-w-6xl mx-auto">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-brand-gray" />
          </div>
          <div className="relative flex justify-center">
            <div className="h-[2px] w-48 bg-gradient-to-r from-transparent via-primary/60 to-transparent absolute top-0 left-1/2 -translate-x-1/2" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-4 animate-pulse shadow-[0_0_12px_rgba(209,39,50,0.2)] hover:shadow-[0_0_20px_rgba(209,39,50,0.32)] transition-shadow duration-500" style={{ animationDuration: "3s" }}>
              <MapPin size={13} /> {locationsBadge}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-brand-black mb-3">{locationsTitle}</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {locationsDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-1 space-y-5">
              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <h3 className="text-brand-black font-bold">{officeLabel}</h3>
                </div>
                <p className="text-sm text-muted-foreground">Vitebsk, Belarus</p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <h3 className="text-brand-black font-bold">{parkingLabel}</h3>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground mb-5">
                  <p className="text-brand-black font-semibold">Gariūnai Car Market</p>
                  <p>Site 309A</p>
                  <p>Gariūnų g. 49</p>
                  <p>Vilnius, 02300 Vilniaus m. sav.</p>
                  <p>Lithuania</p>
                </div>
                <div className="flex flex-col gap-2">
                  <a
                    href="https://maps.google.com/?q=Gariu%CC%B3nu%CC%B3+g.+49,+02300+Vilnius"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Navigation size={14} /> {t("contact.openMaps")}
                  </a>
                  <a
                    href="https://maps.apple.com/?q=Gari%C5%ABn%C5%B3+g.+49,+Vilnius"
                    target="_blank"
                    rel="noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-border text-muted-foreground text-sm font-medium hover:text-brand-black hover:border-brand-black/20 transition-colors"
                  >
                    <MapPin size={14} /> {t("contact.appleMaps")}
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <h3 className="text-brand-black font-bold mb-4">{t("contact.workingHours")}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("contact.monFri")}</span>
                    <span className="text-brand-black">08:00 – 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("contact.satSun")}</span>
                    <span className="text-brand-black">08:00 – 19:00</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-border/50 min-h-[380px]">
              <iframe
                title="VIN EURO CAR location — Gariūnai Car Market, Vilnius"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2306.6!2d25.1795!3d54.6702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46dd9415fce4c605%3A0x3b0daedf5c07d34d!2sGari%C5%ABn%C5%B3+g.+49%2C+Vilnius+02300!5e0!3m2!1sen!2slt!4v1720000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "380px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
