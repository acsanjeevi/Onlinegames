import { ProfileClient } from './ProfileClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function ProfilePage({ params }: { params: { locale: string } }) {
  return <ProfileClient locale={params.locale} />;
}
