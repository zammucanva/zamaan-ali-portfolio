import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
const englishLogo = { url: "/brand/ashal-english-rectangle.webp", original_filename: "ashal-english-rectangle.webp", asset_id: "rectangle-english" };
const hindiLogo = { url: "/brand/ashal-hindi-rectangle.webp", original_filename: "ashal-hindi-rectangle.webp", asset_id: "rectangle-hindi" };
const farsiLogo = { url: "/brand/ashal-farsi-rectangle.webp", original_filename: "ashal-farsi-rectangle.webp", asset_id: "rectangle-farsi" };
const arabicLogo = { url: "/brand/ashal-arabic-rectangle.webp", original_filename: "ashal-arabic-rectangle.webp", asset_id: "rectangle-arabic" };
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
      width={1200}
      height={973}
      loading={prominent ? "lazy" : "eager"}
      fetchPriority={prominent ? "auto" : "high"}
      className={
        prominent
          ? "block h-auto w-80 max-w-full object-contain"
          : "block h-14 w-[69px] shrink-0 object-contain"
      }
      data-language-logo={language}
    />
  );
}
