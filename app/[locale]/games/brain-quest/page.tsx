// app/[locale]/games/brain-quest/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import BrainQuest from '@/components/games/BrainQuest';
import AdSlot from '@/components/AdSlot';
import HowToPlay from '@/components/HowToPlay';

export default function BrainQuestPage() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-6 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          ← {t('back')}
        </button>
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_TOP} />
        <BrainQuest />
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_BOTTOM} />
        <HowToPlay game="brain-quest" />
      </div>
    </div>
  );
}
