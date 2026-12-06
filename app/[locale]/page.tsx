// app/[locale]/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import GameHub from '@/components/GameHub';
import LanguageSelector from '@/components/LanguageSelector';

export default function HomePage() {
  const t = useTranslations();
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
      </main>

      <footer className="bg-gray-900 text-gray-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center">{t('footer_text')}</p>
        </div>
      </footer>
    </div>
  );
}
