import { LeaderboardClient } from './LeaderboardClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LeaderboardPage({ params }: { params: { locale: string } }) {
  return <LeaderboardClient locale={params.locale} />;
}
