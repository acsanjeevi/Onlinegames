// app/[locale]/games/memory-masters/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import MemoryMasters from '@/components/games/MemoryMasters';
import AdSlot from '@/components/AdSlot';
import HowToPlay from '@/components/HowToPlay';

export default function MemoryMastersPage() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-6 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
        >
          ← {t('back')}
        </button>
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_TOP} />
        <MemoryMasters />
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_BOTTOM} />
        <HowToPlay game="memory-masters" />
      </div>
    </div>
  );
}
