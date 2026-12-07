// app/[locale]/layout.tsx
import { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import '../globals.css';
import { buildMetadata } from '@/lib/metadata';

const locales = ['en', 'ta', 'hi', 'ml', 'te', 'kn'];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale)) return {};
  const messages = (await import(`../../messages/${locale}.json`)).default;
  return {
    ...(await buildMetadata(locale, 'app_title', 'hub_description')),
    title: { default: `PlayVerse India - ${messages.app_subtitle}`, template: '%s | PlayVerse India' },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 text-gray-900 min-h-screen">
        {children}
      </div>
    </NextIntlClientProvider>
  );
}
