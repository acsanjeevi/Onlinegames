// components/GameCard.tsx
'use client';

import { useTranslations } from 'next-intl';

interface GameCardProps {
  game: {
    id: string;
    icon: string;
    color: string;
  };
  onPlay: () => void;
}

export default function GameCard({ game, onPlay }: GameCardProps) {
  const t = useTranslations();
  const gameKey = `game_${game.id}` as any;

  return (
    <div className={`bg-gradient-to-br ${game.color} rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1 cursor-pointer group`}>
      <div className="p-6 h-full flex flex-col justify-between">
        {/* Icon */}
        <div className="text-5xl mb-4 group-hover:scale-110 transition">{game.icon}</div>

        {/* Title & Description */}
        <div className="mb-6 flex-grow">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {t(`${gameKey}_title`)}
          </h3>
          <p className="text-sm text-gray-700">
            {t(`${gameKey}_description`)}
          </p>
        </div>

        {/* Play Button */}
        <button
          onClick={onPlay}
          className="w-full bg-white text-gray-900 font-bold py-3 rounded-lg hover:bg-gray-100 transition transform active:scale-95"
          aria-label={`Play ${t(`${gameKey}_title`)}`}
        >
          {t('play_button')} ▶
        </button>
      </div>
    </div>
  );
}
