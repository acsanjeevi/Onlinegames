// app/[locale]/page.tsx
'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import GameHub from '@/components/GameHub';
import LanguageSelector from '@/components/LanguageSelector';
import AdSlot from '@/components/AdSlot';

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold">{t('app_title')}</h1>
              <p className="text-purple-100 mt-2">{t('app_subtitle')}</p>
            </div>
            <LanguageSelector />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <GameHub />
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} />
      </main>

      <footer className="bg-gray-900 text-gray-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="flex justify-center gap-6 mb-4 text-sm">
            <Link href={`/${locale}/about`} className="hover:text-white">{t('about_title')}</Link>
            <Link href={`/${locale}/contact`} className="hover:text-white">{t('contact_title')}</Link>
            <Link href={`/${locale}/privacy`} className="hover:text-white">{t('privacy_title')}</Link>
          </nav>
          <p className="text-center">{t('footer_text')}</p>
        </div>
      </footer>
    </div>
  );
}
