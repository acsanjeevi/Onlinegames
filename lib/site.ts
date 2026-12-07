export const SITE_URL = 'https://games.sanjeeviaandi.in';
export const LOCALES = ['en', 'ta', 'hi', 'ml', 'te', 'kn'] as const;
export const DEFAULT_LOCALE = 'en';
export const GAME_IDS = ['quiz-arena', 'brain-quest', 'memory-masters', 'word-warriors'] as const;
export const PAGES = ['about', 'contact', 'privacy'] as const;

export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || '';

/** Locale-prefixed path; the default locale is served without a prefix (localePrefix: 'as-needed'). */
export function localePath(locale: string, path = ''): string {
  const suffix = path ? `/${path}` : '';
  if (locale === DEFAULT_LOCALE) return suffix || '/';
  return `/${locale}${suffix}`;
}

export function languageAlternates(path = ''): Record<string, string> {
  const entries = LOCALES.map((l) => [l, localePath(l, path)] as const);
  return { ...Object.fromEntries(entries), 'x-default': localePath(DEFAULT_LOCALE, path) };
}
