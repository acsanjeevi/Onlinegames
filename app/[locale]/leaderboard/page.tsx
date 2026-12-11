import { LeaderboardClient } from './LeaderboardClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LeaderboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LeaderboardClient locale={locale} />;
}
