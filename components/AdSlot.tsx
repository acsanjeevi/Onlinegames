'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  /** AdSense ad unit id (data-ad-slot). Without it, a reserved empty placeholder is rendered. */
  slot?: string;
  className?: string;
  /** Reserved height in px, prevents layout shift. */
  minHeight?: number;
}

const CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || '';

export default function AdSlot({ slot, className = '', minHeight = 100 }: AdSlotProps) {
  const pushed = useRef(false);
  const enabled = Boolean(CLIENT_ID && slot);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a blocked script must never break the page.
    }
  }, [enabled]);

  return (
    <div
      className={`w-full overflow-hidden my-4 ${className}`}
      style={{ minHeight }}
      aria-hidden={!enabled}
      data-ad-placeholder={enabled ? undefined : 'true'}
    >
      {enabled && (
        <ins
          className="adsbygoogle"
          style={{ display: 'block', minHeight }}
          data-ad-client={CLIENT_ID}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      )}
    </div>
  );
}
