import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { languageAlternates, localePath } from './site';

/** Builds per-page metadata from existing translation keys. `path` is relative to the locale root. */
export async function buildMetadata(
  locale: string,
  titleKey: string,
  descriptionKey: string,
  path = ''
): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const title = t(titleKey);
  const description = t(descriptionKey);
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { title, description, url, locale },
  };
}
