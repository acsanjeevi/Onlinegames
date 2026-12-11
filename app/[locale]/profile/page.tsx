import { ProfileClient } from './ProfileClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ProfileClient locale={locale} />;
}
