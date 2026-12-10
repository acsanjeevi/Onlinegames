import createMiddleware from "next-intl/middleware";

export const runtime = "experimental-edge";

export default createMiddleware({
  locales: ["en", "ta", "hi", "kn", "ml", "te"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export const config = {
  matcher: [
    // Match root and locale-prefixed routes
    "/",
    "/(en|ta|hi|kn|ml|te)/:path*",
  ],
};
