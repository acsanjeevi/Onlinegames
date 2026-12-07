// app/[locale]/games/quiz-arena/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import QuizArena from '@/components/games/QuizArena';
import AdSlot from '@/components/AdSlot';
import HowToPlay from '@/components/HowToPlay';

export default function QuizArenaPage() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          ← {t('back')}
        </button>
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_TOP} />
        <QuizArena />
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_BOTTOM} />
        <HowToPlay game="quiz-arena" />
      </div>
    </div>
  );
}
