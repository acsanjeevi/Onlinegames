import { buildMetadata } from '@/lib/metadata';
import { ReactNode } from 'react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata(locale, 'game_quiz-arena_title', 'game_quiz-arena_description', 'games/quiz-arena');
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
