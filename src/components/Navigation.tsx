"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, Moon, Sun, Gamepad2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const locales = ["en", "ta", "hi", "kn", "ml", "te"];
const localeNames: Record<string, string> = {
  en: "English",
  ta: "Tamil",
  hi: "हिंदी",
  kn: "ಕನ್ನಡ",
  ml: "മലയാളം",
  te: "తెలుగు",
};

export default function Navigation({ locale = "en" }: { locale?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();

  const currentLocale = locale || pathname.split("/")[1] || "en";
  const navItems = ["games", "leaderboard", "profile", "settings"];

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (typeof window !== "undefined") {
      document.documentElement.classList.toggle("dark");
    }
  };

  const changeLocale = (locale: string) => {
    const newPath = pathname.replace(/^\/[a-z]{2}/, `/${locale}`);
    if (typeof window !== "undefined") {
      window.location.href = newPath || `/${locale}`;
    }
  };

  const menuItems = [
    { label: "Home", href: `/${currentLocale}` },
    { label: "Games", href: `/${currentLocale}/games` },
    { label: "Leaderboard", href: `/${currentLocale}/leaderboard` },
    { label: "Profile", href: `/${currentLocale}/profile` },
    { label: "Settings", href: `/${currentLocale}/settings` },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-surface/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={`/${currentLocale}`}
          className="flex items-center gap-2 font-bold text-2xl gradient-text"
        >
          <Gamepad2 className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          <span>VortexGames</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-medium transition-colors ${
                pathname.includes(item.href.split("/").pop())
                  ? "text-primary-600 dark:text-primary-400"
                  : "text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* Language Selector */}
          <div className="hidden sm:block">
            <select
              value={currentLocale}
              onChange={(e) => changeLocale(e.target.value)}
              className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm font-medium border-none cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              {locales.map((locale) => (
                <option key={locale} value={locale}>
                  {localeNames[locale]}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-surface border-t border-gray-200 dark:border-gray-800"
          >
            <div className="px-6 py-4 space-y-3">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-gray-200 dark:border-gray-800 pt-3 mt-3">
                <select
                  value={currentLocale}
                  onChange={(e) => {
                    changeLocale(e.target.value);
                    setIsOpen(false);
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm font-medium border-none cursor-pointer"
                >
                  {locales.map((locale) => (
                    <option key={locale} value={locale}>
                      {localeNames[locale]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
