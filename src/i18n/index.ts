import { en } from './en';
import { it } from './it';
import { es } from './es';
import { de } from './de';
import { fr } from './fr';
import { LOCALES, LOCALE_ORDER, type LandingCopy, type Locale } from './schema';

export type { LandingCopy, Locale, LocaleMeta, VerdictItem, VerdictKey, VerdictMap } from './schema';
export { LOCALES, LOCALE_ORDER };

const TRANSLATIONS: Record<Locale, LandingCopy> = {
  en,
  it,
  es,
  de,
  fr,
};

export function getCopy(locale: Locale): LandingCopy {
  return TRANSLATIONS[locale];
}
