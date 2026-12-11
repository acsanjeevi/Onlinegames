import { GamesClient } from './GamesClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function GamesPage({ params }: { params: { locale: string } }) {
  return <GamesClient locale={params.locale} />;
}
