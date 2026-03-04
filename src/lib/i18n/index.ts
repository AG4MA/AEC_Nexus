export { default as it } from './it';
export { default as en } from './en';
export type { Translations } from './it';

export type Locale = 'it' | 'en';

import itTranslations from './it';
import enTranslations from './en';

export function getTranslations(locale: Locale) {
  return locale === 'en' ? enTranslations : itTranslations;
}
