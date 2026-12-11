export type AdPlacement = "top" | "sidebar" | "bottom" | "inline";
export type AdSize = "responsive" | "banner" | "square" | "leaderboard";

export interface AdConfig {
  placement: AdPlacement;
  size: AdSize;
  clientId?: string;
  slotId?: string;
}

export const AD_PLACEMENTS = {
  TOP_BANNER: {
    placement: "top" as AdPlacement,
    size: "leaderboard" as AdSize,
  },
  SIDEBAR: {
    placement: "sidebar" as AdPlacement,
    size: "square" as AdSize,
  },
  BOTTOM_BANNER: {
    placement: "bottom" as AdPlacement,
    size: "leaderboard" as AdSize,
  },
  INLINE: {
    placement: "inline" as AdPlacement,
    size: "responsive" as AdSize,
  },
};

export const initAds = () => {
  if (typeof window === "undefined") return;

  if (window.adsbygoogle === undefined) {
    window.adsbygoogle = [];
  }

  try {
    if (window.adsbygoogle) {
      window.adsbygoogle.push({});
    }
  } catch (err) {
    console.error("Error initializing ads:", err);
  }
};

export const pushAds = () => {
  if (typeof window === "undefined" || !window.adsbygoogle) return;

  try {
    window.adsbygoogle.push({});
  } catch (err) {
    console.error("Error pushing ads:", err);
  }
};

export const getAdSlotId = (placement: AdPlacement): string => {
  const slots: { [key in AdPlacement]: string } = {
    top: "7246394149",
    sidebar: "7246394150",
    bottom: "7246394151",
    inline: "7246394152",
  };

  return slots[placement] || slots.inline;
};

export const getAdSize = (size: AdSize): [number, number][] => {
  const sizes: { [key in AdSize]: [number, number][] } = {
    responsive: [["auto"]],
    banner: [[728, 90], [970, 90]],
    square: [[250, 250], [300, 300]],
    leaderboard: [[728, 90], [970, 250], [970, 90]],
  };

  return sizes[size] || sizes.responsive;
};
