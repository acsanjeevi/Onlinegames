// components/GameHub.tsx
'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import GameCard from './GameCard';
import { GAMES } from '@/lib/gameRegistry';

export default function GameHub() {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  
  // Extract locale from pathname (format: /locale/... or just /... for default)
  const locale = pathname.split('/')[1] || 'en';

  return (
    <div className="space-y-12">
      {/* Introduction */}
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl font-bold text-gray-900">{t('welcome_message')}</h2>
        <p className="text-lg text-gray-600">{t('hub_description')}</p>
      </div>

      {/* Featured Games */}
      <div>
        <h3 className="text-2xl font-bold mb-6 text-gray-900">{t('featured_games')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GAMES.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onPlay={() => router.push(`/${locale}/games/${game.id}`)}
            />
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold mb-6 text-gray-900">{t('game_stats')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard label={t('total_games')} value="4" />
          <StatCard label={t('languages')} value="6" />
          <StatCard label={t('difficulty_levels')} value="3" />
          <StatCard label={t('play_anytime')} value="∞" />
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg">
      <div className="text-3xl font-bold text-purple-600 mb-2">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
