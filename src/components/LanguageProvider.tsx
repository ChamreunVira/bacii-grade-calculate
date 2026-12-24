'use client';

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

export type Language = 'km' | 'en';

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void } | null>(null);

const subscribeToLanguage = (onChange: () => void) => {
  window.addEventListener('storage', onChange);
  window.addEventListener('bacii-language-change', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('bacii-language-change', onChange);
  };
};

const getLanguageSnapshot = (): Language => {
  const saved = window.localStorage.getItem('bacii-language');
  return saved === 'en' ? 'en' : 'km';
};

const getServerLanguageSnapshot = (): Language => 'km';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribeToLanguage, getLanguageSnapshot, getServerLanguageSnapshot);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    window.localStorage.setItem('bacii-language', nextLanguage);
    window.dispatchEvent(new Event('bacii-language-change'));
  };

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
