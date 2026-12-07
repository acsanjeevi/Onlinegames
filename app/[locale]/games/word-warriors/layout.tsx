import { buildMetadata } from '@/lib/metadata';
import { ReactNode } from 'react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata(locale, 'game_word-warriors_title', 'game_word-warriors_description', 'games/word-warriors');
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
