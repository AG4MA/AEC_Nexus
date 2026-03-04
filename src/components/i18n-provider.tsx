'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Locale, Translations } from '@/lib/i18n';
import { getTranslations } from '@/lib/i18n';

interface I18nContextType {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('it');
  const [t, setT] = useState<Translations>(getTranslations('it'));

  useEffect(() => {
    const saved = localStorage.getItem('aec-nexus-locale') as Locale | null;
    if (saved && (saved === 'it' || saved === 'en')) {
      setLocaleState(saved);
      setT(getTranslations(saved));
    }
  }, []);

  function setLocale(newLocale: Locale) {
    setLocaleState(newLocale);
    setT(getTranslations(newLocale));
    localStorage.setItem('aec-nexus-locale', newLocale);
    document.documentElement.lang = newLocale;
  }

  return (
    <I18nContext.Provider value={{ locale, t, setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
