'use client';

import { useTranslations } from 'next-intl';

const PARAGRAPHS = ['p1', 'p2', 'p3'] as const;

export default function HowToPlay({ game }: { game: string }) {
  const t = useTranslations();

  return (
    <section className="mt-8 bg-white rounded-xl shadow-lg p-6 sm:p-8 text-gray-800">
      <h2 className="text-2xl font-bold mb-4">
        {t('howto_title')}: {t(`game_${game}_title`)}
      </h2>
      <div className="space-y-4 leading-relaxed">
        {PARAGRAPHS.map((p) => (
          <p key={p}>{t(`howto_${game}_${p}`)}</p>
        ))}
      </div>
    </section>
  );
}
