import { Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { useTranslation } from "@/context/translation-context";
import { useSettings } from "@/context/settings-context";

export function TopBar() {
  const { language, setLanguage, t } = useTranslation();
  const { settings } = useSettings();

  return (
    <div className="w-full bg-gradient-to-r from-[#4d4d2b] to-[#404023] text-white text-xs py-[4px] px-6 md:px-8 border-b border-[#3e3e22] font-sans rounded-t-[10px]">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 w-full">
        {/* Contact info list */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href={`mailto:${settings.adminEmail}`}
            className="flex items-center gap-2 group transition-colors"
          >
            <span className="flex items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 border border-white/10 text-white p-1.5 transition-all duration-200">
              <Mail className="h-3.5 w-3.5" />
            </span>
            <span className="font-normal text-white/80 group-hover:text-white text-[13px] transition-colors">
              {settings.adminEmail}
            </span>
          </a>
          <a
            href="https://share.google/6vds1ZiCWaO22GYBu"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group transition-colors"
          >
            <span className="flex items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 border border-white/10 text-white p-1.5 transition-all duration-200">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <span className="font-normal text-white/80 group-hover:text-white text-[13px] transition-colors">
              {t("topbar.location")}
            </span>
          </a>
        </div>

        {/* Live indicator / Emergency services */}
        <div className="hidden lg:flex items-center gap-2.5 flex-1 justify-center">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[13px] font-medium text-white/90">
            {t("topbar.emergency")}
          </span>
        </div>

        {/* Social Media & Language selector */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              href="https://share.google/6vds1ZiCWaO22GYBu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="JRM Construction on Google Business Profile"
              className="flex items-center justify-center rounded-full bg-white/10 hover:bg-white border border-white/10 text-white hover:text-[#4285F4] p-1.5 transition-all duration-200"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M21.35 11.1h-9.18v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/jrmconstructionlandscaping"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="JRM Construction on Facebook"
              className="flex items-center justify-center rounded-full bg-white/10 hover:bg-[#1877F2] border border-white/10 text-white p-1.5 transition-all duration-200"
            >
              <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/jrmconstructionlandscaping/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="JRM Construction on Instagram"
              className="flex items-center justify-center rounded-full bg-white/10 hover:bg-[#E1306C] border border-white/10 text-white p-1.5 transition-all duration-200"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <span className="text-white/20" aria-hidden="true">|</span>
          <div className="flex items-center gap-2 text-[12px] font-medium select-none text-white/50">
            <button
              onClick={() => setLanguage("en")}
              className={`flex items-center gap-1.5 cursor-pointer transition-colors ${language === "en" ? "text-white font-semibold" : "hover:text-white text-white/50"
                }`}
            >
              <span className="text-sm">🇺🇸</span> EN
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => setLanguage("es")}
              className={`flex items-center gap-1.5 cursor-pointer transition-colors ${language === "es" ? "text-white font-semibold" : "hover:text-white text-white/50"
                }`}
            >
              <span className="text-sm">🇪🇸</span> ES
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
