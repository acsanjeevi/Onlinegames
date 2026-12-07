// app/[locale]/games/word-warriors/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import WordWarriors from '@/components/games/WordWarriors';
import AdSlot from '@/components/AdSlot';
import HowToPlay from '@/components/HowToPlay';

export default function WordWarriorsPage() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 p-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-6 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
        >
          ← {t('back')}
        </button>
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_TOP} />
        <WordWarriors />
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_BOTTOM} />
        <HowToPlay game="word-warriors" />
      </div>
    </div>
  );
}
