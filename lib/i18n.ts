import en from "@/messages/en.json";
import ta from "@/messages/ta.json";
import hi from "@/messages/hi.json";
import kn from "@/messages/kn.json";
import ml from "@/messages/ml.json";
import te from "@/messages/te.json";

const messages = {
  en,
  ta,
  hi,
  kn,
  ml,
  te,
};

export function getMessage(locale: string, key: string): string {
  const loc = locale as keyof typeof messages;
  const msgObj = messages[loc] || messages.en;
  
  // Navigate through nested keys (e.g., "home.title" -> messages.home.title)
  const keys = key.split(".");
  let value: any = msgObj;
  
  for (const k of keys) {
    value = value?.[k];
    if (!value) break;
  }
  
  // Return the value if it's a string, otherwise return the key itself
  return typeof value === "string" ? value : key;
}

