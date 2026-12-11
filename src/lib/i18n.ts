import { getRequestConfig } from "next-intl/server";

const locales = ["en", "ta", "hi", "kn", "ml", "te"] as const;

const messagesCache: Record<string, any> = {};

export async function getMessage(locale: string, key: string): Promise<string> {
  if (!messagesCache[locale]) {
    messagesCache[locale] = (await import(`../../messages/${locale}.json`)).default;
  }
  
  const keys = key.split(".");
  let value = messagesCache[locale];
  
  for (const k of keys) {
    value = value[k];
    if (!value) return key;
  }
  
  return value;
}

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
