import { getRequestConfig } from "next-intl/server";

const locales = ["en", "ta", "hi", "kn", "ml", "te"] as const;

export default getRequestConfig(async ({ requestLocale }: any) => {
  let locale = requestLocale || "en";

  if (!locales.includes(locale as any)) {
    locale = "en";
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
