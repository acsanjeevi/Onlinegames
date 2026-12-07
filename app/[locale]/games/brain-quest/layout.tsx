import { buildMetadata } from '@/lib/metadata';
import { ReactNode } from 'react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata(locale, 'game_brain-quest_title', 'game_brain-quest_description', 'games/brain-quest');
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
