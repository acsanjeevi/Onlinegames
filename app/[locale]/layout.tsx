import { ReactNode } from "react";
import { notFound } from "next/navigation";

const locales = ["en", "ta", "hi", "kn", "ml", "te"];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  if (!locales.includes(locale as any)) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      {children}
    </div>
  );
}
