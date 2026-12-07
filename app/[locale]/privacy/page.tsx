'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

export default function PrivacyPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-teal-500 to-blue-500 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-8">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center text-white hover:text-gray-200 transition"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('privacy_back_home')}
          </Link>
        </nav>

        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-teal-600 px-8 py-12">
            <h1 className="text-4xl font-bold text-white mb-4">{t('privacy_title')}</h1>
            <p className="text-lg text-green-100">{t('privacy_last_updated')}</p>
          </div>

          <div className="px-8 py-12 space-y-8">
            <section>
              <p className="text-gray-600 leading-relaxed">{t('privacy_introduction')}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_data_collection_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_data_collection_description')}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>{t('privacy_data_collection_1')}</li>
                <li>{t('privacy_data_collection_2')}</li>
                <li>{t('privacy_data_collection_3')}</li>
                <li>{t('privacy_data_collection_4')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_usage_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_usage_description')}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>{t('privacy_usage_1')}</li>
                <li>{t('privacy_usage_2')}</li>
                <li>{t('privacy_usage_3')}</li>
                <li>{t('privacy_usage_4')}</li>
              </ul>
            </section>

            <section className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-600">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_cookies_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_cookies_description')}</p>
              <div className="bg-white p-4 rounded mb-4 border border-yellow-200">
                <p className="font-semibold text-gray-800 mb-2">{t('privacy_cookies_google')}</p>
                <p className="text-gray-600 text-sm">{t('privacy_cookies_google_description')}</p>
              </div>
              <p className="text-gray-600 text-sm italic">{t('privacy_cookies_learn_more')}</p>
            </section>

            <section className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-600">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_adsense_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_adsense_p1')}</p>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_adsense_p2')}</p>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{t('privacy_adsense_optout_title')}</h3>
              <ul className="list-disc list-inside space-y-2 text-blue-700 underline-offset-2">
                <li>
                  <a className="hover:underline" href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                    {t('privacy_adsense_link_settings')}
                  </a>
                </li>
                <li>
                  <a className="hover:underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
                    {t('privacy_adsense_link_policy')}
                  </a>
                </li>
                <li>
                  <a className="hover:underline" href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                    {t('privacy_adsense_link_aboutads')}
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_third_party_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_third_party_description')}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>{t('privacy_third_party_google_adsense')}</li>
                <li>{t('privacy_third_party_github')}</li>
              </ul>
            </section>

            <section className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_coppa_title')}</h2>
              <p className="text-gray-600 leading-relaxed">{t('privacy_coppa_description')}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_gdpr_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_gdpr_description')}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>{t('privacy_gdpr_rights_1')}</li>
                <li>{t('privacy_gdpr_rights_2')}</li>
                <li>{t('privacy_gdpr_rights_3')}</li>
                <li>{t('privacy_gdpr_rights_4')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_security_title')}</h2>
              <p className="text-gray-600 leading-relaxed">{t('privacy_security_description')}</p>
            </section>

            <section className="bg-purple-50 p-6 rounded-lg border-2 border-purple-300">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('privacy_contact_title')}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{t('privacy_contact_description')}</p>
              <Link
                href={`/${locale}/contact`}
                className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition"
              >
                {t('privacy_contact_button')}
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
