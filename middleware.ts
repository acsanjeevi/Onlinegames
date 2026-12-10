import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "ta", "hi", "kn", "ml", "te"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export const config = {
  matcher: [
    // Match all requests except static files and Next.js internals
    "/((?!_next|_vercel|.*\\.[\\w]+$).*)",
  ],
};
