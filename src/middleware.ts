import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "ta", "hi", "kn", "ml", "te"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export const config = {
  matcher: [
    "/",
    "/(ta|hi|kn|ml|te|en)/:path*",
    "/((?!_next|_vercel|.*\\..*).*)",
  ],
};
