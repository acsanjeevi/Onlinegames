import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "ta", "hi", "kn", "ml", "te"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export const config = {
  matcher: [
    // Enable a redirect to a matching locale at the root
    "/",
    // Set a cookie to remember the previous locale for all requests that have a locale prefix
    "/(ta|hi|kn|ml|te|en)/:path*",
    // Enable redirects that add missing locales
    // (e.g. `/pathnames` -> `/en/pathnames`)
    "/((?!_next|_vercel|.*\\..*).*)",
  ],
};
