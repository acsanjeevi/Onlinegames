// i18n.ts
import { getRequestConfig } from 'next-intl/server';

const DEFAULT_LOCALE = 'en';
const locales = ['en', 'ta', 'hi', 'ml', 'te', 'kn'];

export default getRequestConfig(async ({ locale }) => {
  const validLocale = locale && locales.includes(locale) ? locale : DEFAULT_LOCALE;
  const messages = (await import(`./messages/${validLocale}.json`)).default;
  
  return { 
    locale: validLocale,
    messages 
  };
});
