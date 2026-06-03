"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { dictionary, type Language, type PortfolioCopy } from "@/data/i18n";

type LanguageContextValue = {
  language: Language;
  copy: PortfolioCopy;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("portfolio-language");

    if (storedLanguage === "es" || storedLanguage === "en") {
      setLanguageState(storedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("portfolio-language", language);
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    const setLanguage = (nextLanguage: Language) => setLanguageState(nextLanguage);

    return {
      language,
      copy: dictionary[language],
      setLanguage,
      toggleLanguage: () => setLanguageState((current) => (current === "es" ? "en" : "es")),
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
