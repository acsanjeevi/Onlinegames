import type { MetadataRoute } from 'next';
import { GAME_IDS, LOCALES, PAGES, SITE_URL, languageAlternates, localePath } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...PAGES, ...GAME_IDS.map((g) => `games/${g}`)];
  const lastModified = new Date();

  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      lastModified,
      changeFrequency: path === '' || path.startsWith('games') ? ('weekly' as const) : ('monthly' as const),
      priority: path === '' ? 1 : path.startsWith('games') ? 0.8 : 0.5,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([l, p]) => [l, `${SITE_URL}${p}`])
        ),
      },
    }))
  );
}
