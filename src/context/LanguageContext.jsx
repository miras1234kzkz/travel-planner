import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { locales, defaultLocale } from "../i18n";

const LanguageContext = createContext(null);

const STORAGE_KEY = "travel-planner-lang";

function getInitialLocale() {
  if (typeof window === "undefined") return defaultLocale;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved && locales[saved]) return saved;
  const browser = (navigator.language || "").slice(0, 2);
  if (browser === "kk") return "kk";
  if (browser === "en") return "en";
  return defaultLocale;
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLocale);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: locales[lang].ui, vacationTypes: locales[lang].vacationTypes }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
