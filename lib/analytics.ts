export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export type GAEventParams = {
  event: string;
  [key: string]: string | number | boolean;
};

export const pageview = (url: string) => {
  if (!GA_ID || typeof window === "undefined") return;

  window.gtag?.("config", GA_ID, {
    page_path: url,
  });
};

export const event = (params: GAEventParams) => {
  if (!GA_ID || typeof window === "undefined") return;

  window.gtag?.("event", params.event, {
    ...params,
  });
};

export const trackGamePlay = (gameName: string, gameDifficulty?: string) => {
  event({
    event: "game_play",
    game_name: gameName,
    game_difficulty: gameDifficulty || "normal",
  });
};

export const trackGameComplete = (
  gameName: string,
  score: number,
  timeTaken: number
) => {
  event({
    event: "game_complete",
    game_name: gameName,
    score,
    time_taken_seconds: timeTaken,
  });
};

export const trackTeamCreate = (teamName: string, memberCount: number) => {
  event({
    event: "team_create",
    team_name: teamName,
    member_count: memberCount,
  });
};

export const trackUserRegistration = (registrationMethod: string) => {
  event({
    event: "sign_up",
    method: registrationMethod,
  });
};

export const trackUserLogin = () => {
  event({
    event: "login",
  });
};

export const trackLeaderboardView = (leaderboardType: string) => {
  event({
    event: "leaderboard_view",
    leaderboard_type: leaderboardType,
  });
};

export const trackProfileView = (userId: string) => {
  event({
    event: "profile_view",
    user_id: userId,
  });
};

export const trackSettingsChange = (setting: string, newValue: string) => {
  event({
    event: "settings_change",
    setting_name: setting,
    new_value: newValue,
  });
};

export const trackLanguageChange = (language: string) => {
  event({
    event: "language_change",
    language,
  });
};

export const trackError = (errorMessage: string, severity: string) => {
  event({
    event: "error_occurred",
    error_message: errorMessage,
    severity,
  });
};

export const trackSearch = (searchQuery: string, resultsCount: number) => {
  event({
    event: "search",
    search_term: searchQuery,
    results_count: resultsCount,
  });
};

export const trackCTAClick = (ctaName: string, ctaLocation: string) => {
  event({
    event: "cta_click",
    cta_name: ctaName,
    cta_location: ctaLocation,
  });
};

export const trackPageScroll = (pageName: string, scrollPercentage: number) => {
  event({
    event: "page_scroll",
    page_name: pageName,
    scroll_percentage: scrollPercentage,
  });
};

export const trackTimeOnPage = (pageName: string, timeSpent: number) => {
  event({
    event: "time_on_page",
    page_name: pageName,
    time_spent_seconds: timeSpent,
  });
};
