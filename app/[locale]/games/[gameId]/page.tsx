import { GameDetailClient } from './GameDetailClient';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];
const gameIds = [
  'brain-quest',
  'memory-masters',
  'quiz-arena',
  'word-warriors',
  'sudoku',
  'hangman',
  'word-search',
  'dice-roller',
  'trivia-master',
  'speed-clicker',
  'concentration',
  'card-flip',
];

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    gameIds.map((gameId) => ({ locale, gameId }))
  );
}

interface GameDetailPageProps {
  params: Promise<{ locale: string; gameId: string }>;
}

export default async function GameDetailPage({
  params,
}: GameDetailPageProps) {
  const { locale, gameId } = await params;
  return <GameDetailClient locale={locale} gameId={gameId} />;
}
