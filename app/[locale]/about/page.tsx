'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-8">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center text-white hover:text-gray-200 transition"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('about_back_home')}
          </Link>
        </nav>

        <div className="bg-white rounded-lg shadow-2xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-12">
            <h1 className="text-4xl font-bold text-white mb-4">{t('about_title')}</h1>
            <p className="text-xl text-purple-100">{t('about_subtitle')}</p>
          </div>

          <div className="px-8 py-12 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('about_mission_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('about_mission_description')}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>{t('about_mission_points_1')}</li>
                <li>{t('about_mission_points_2')}</li>
                <li>{t('about_mission_points_3')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('about_vision_title')}</h2>
              <p className="text-gray-600 leading-relaxed">{t('about_vision_description')}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('about_values_title')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-600">
                    <p className="text-gray-600">{t(`about_values_${i}`)}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('about_languages_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('about_languages_description')}</p>
              <div className="flex flex-wrap gap-3">
                {['en', 'ta', 'hi', 'ml', 'te', 'kn'].map((lang) => (
                  <span key={lang} className="bg-purple-200 text-purple-800 px-4 py-2 rounded-full font-medium">
                    {t(`about_languages_${lang}`)}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-purple-100 p-8 rounded-lg border-2 border-purple-600">
              <h2 className="text-2xl font-bold text-purple-800 mb-4">{t('about_cta_title')}</h2>
              <p className="text-gray-700 mb-6">{t('about_cta_description')}</p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={`/${locale}`}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105"
                >
                  {t('about_play_now')}
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105"
                >
                  {t('about_contact_us')}
                </Link>
              </div>
            </section>
          </div>
        </div>

        <div className="text-center text-white">
          <p>{t('about_footer')}</p>
        </div>
      </div>
    </div>
  );
}
