import { SettingsClient } from './SettingsClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function SettingsPage({ params }: { params: { locale: string } }) {
  return <SettingsClient locale={params.locale} />;
}
