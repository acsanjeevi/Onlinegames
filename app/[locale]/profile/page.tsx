import { ProfileClient } from './ProfileClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function ProfilePage() {
  return <ProfileClient />;
}
