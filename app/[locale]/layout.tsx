import { ReactNode } from "react";
import { notFound } from "next/navigation";

const locales = ["en", "ta", "hi", "kn", "ml", "te"];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params: { locale },
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as any)) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      {children}
    </div>
  );
}
