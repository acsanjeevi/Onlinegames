import { buildMetadata } from '@/lib/metadata';
import { ReactNode } from 'react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata(locale, 'game_memory-masters_title', 'game_memory-masters_description', 'games/memory-masters');
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
