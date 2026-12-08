import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { ADSENSE_CLIENT_ID, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'PlayVerse India - Free Multilingual Online Games',
    template: '%s | PlayVerse India',
  },
  description:
    'Play free quiz, puzzle, memory and word games in English, Tamil, Hindi, Malayalam, Telugu and Kannada.',
  openGraph: { siteName: 'PlayVerse India', type: 'website' },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4954360550114394" />
        {ADSENSE_CLIENT_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE_CLIENT_ID)}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
