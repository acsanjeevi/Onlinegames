import { GamePlayClient } from './GamePlayClient';

interface GamePlayPageProps {
  params: Promise<{ locale: string; gameId: string }>;
}

export default async function GamePlayPage({
  params,
}: GamePlayPageProps) {
  const { locale, gameId } = await params;
  return <GamePlayClient locale={locale} gameId={gameId} />;
}
