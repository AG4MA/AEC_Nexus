'use client';

import { useI18n } from '@/components/i18n-provider';
import { Globe } from 'lucide-react';

export function LanguageSwitcher({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const { locale, setLocale } = useI18n();

  return (
    <button
      onClick={() => setLocale(locale === 'it' ? 'en' : 'it')}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
        variant === 'dark'
          ? 'text-gray-400 hover:text-white hover:bg-white/10'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
      title={locale === 'it' ? 'Switch to English' : 'Passa all\'italiano'}
    >
      <Globe className="w-4 h-4" />
      {locale === 'it' ? 'EN' : 'IT'}
    </button>
  );
}
