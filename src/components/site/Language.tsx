import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import englishLogo from "@/assets/ashal-english.png.asset.json";
import hindiLogo from "@/assets/ashal-hindi.png.asset.json";
import farsiLogo from "@/assets/ashal-farsi.webp.asset.json";
import arabicLogo from "@/assets/ashal-arabic.webp.asset.json";
import {
  detectLanguage,
  isLanguage,
  languageDirection,
  translate,
  type Language,
} from "@/data/translations";

export const logos = { en: englishLogo, hi: hindiLogo, fa: farsiLogo, ar: arabicLogo };
const LanguageContext = createContext({
  language: "en" as Language,
  setLanguage: (_value: Language) => {},
  t: (text: string) => text,
});
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    // A manual choice always wins; otherwise follow the browser's language on this visit.
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("portfolio-language");
    } catch {
      /* Language selection still works without storage. */
    }
    setLanguage(isLanguage(saved) ? saved : detectLanguage(navigator.languages ?? []));
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = languageDirection(language);
  }, [language]);
  const changeLanguage = (next: Language) => {
    setLanguage(next);
    try {
      localStorage.setItem("portfolio-language", next);
    } catch {
      /* Use the choice for this visit. */
    }
  };
  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: changeLanguage, t: (text) => translate(text, language) }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  return useContext(LanguageContext);
}
export function BrandLogo({ prominent = false }: { prominent?: boolean }) {
  const { language } = useLanguage();
  return (
    <img
      src={logos[language].url}
      alt="Ashal Productions"
      width={866}
      height={768}
      loading={prominent ? "lazy" : "eager"}
      fetchPriority={prominent ? "auto" : "high"}
      className={
        prominent
          ? "block h-auto w-80 max-w-full rounded-sm border border-border object-contain"
          : "block h-16 w-[72px] shrink-0 rounded-sm object-contain"
      }
      data-language-logo={language}
    />
  );
}
