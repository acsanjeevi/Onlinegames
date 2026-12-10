'use client';

import { useEffect } from 'react';

export function AdSenseComponent({
  slot = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_SLOT || '',
  format = 'auto',
  responsive = true,
}: {
  slot?: string;
  format?: string;
  responsive?: boolean;
}) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (e) {
        console.log('AdSense push error:', e);
      }
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{
        display: 'block',
        width: responsive ? '100%' : 'auto',
        height: 'auto',
      }}
      data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={responsive}
    />
  );
}

export function AdSenseVertical() {
  return (
    <div className="hidden lg:block w-64 sticky top-20">
      <AdSenseComponent slot="1234567890" format="vertical" responsive={true} />
    </div>
  );
}

export function AdSenseHorizontal() {
  return (
    <div className="w-full lg:hidden">
      <AdSenseComponent slot="0987654321" format="horizontal" responsive={true} />
    </div>
  );
}

export function AdSenseInArticle() {
  return (
    <div className="my-8">
      <AdSenseComponent slot="5555555555" format="auto" responsive={true} />
    </div>
  );
}
