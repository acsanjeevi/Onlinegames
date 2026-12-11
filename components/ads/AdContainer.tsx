"use client";

import { useEffect } from "react";
import { AD_PLACEMENTS, type AdConfig, pushAds } from "./AdService";

interface AdContainerProps {
  config?: AdConfig;
  placement?: keyof typeof AD_PLACEMENTS;
  className?: string;
}

export const AdContainer = ({
  config,
  placement = "INLINE",
  className = "",
}: AdContainerProps) => {
  const adConfig = config || AD_PLACEMENTS[placement];

  useEffect(() => {
    pushAds();
  }, []);

  if (!process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID) {
    return null;
  }

  return (
    <div
      className={`ad-container ad-${adConfig.placement} ad-${adConfig.size} ${className}`}
      style={{
        textAlign: "center",
        margin: "1rem auto",
        minHeight: "90px",
      }}
    >
      <ins
        className="adsbygoogle"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
        }}
        data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}
        data-ad-slot={adConfig.slotId || "7246394152"}
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};

export const ResponsiveAdContainer = ({
  className = "",
}: {
  className?: string;
}) => {
  return (
    <AdContainer
      config={{
        placement: "inline",
        size: "responsive",
      }}
      className={className}
    />
  );
};

export const BannerAdContainer = ({ className = "" }: { className?: string }) => {
  return (
    <AdContainer
      config={{
        placement: "top",
        size: "leaderboard",
      }}
      className={className}
    />
  );
};

export const SidebarAdContainer = ({
  className = "",
}: {
  className?: string;
}) => {
  return (
    <AdContainer
      config={{
        placement: "sidebar",
        size: "square",
      }}
      className={className}
    />
  );
};
