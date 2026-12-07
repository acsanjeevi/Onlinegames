import { buildMetadata } from '@/lib/metadata';
import { ReactNode } from 'react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata(locale, 'about_title', 'about_subtitle', 'about');
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
