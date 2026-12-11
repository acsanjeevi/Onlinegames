"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, Moon, Sun, Gamepad2, Bell, User, Settings, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const locales = ["en", "ta", "hi", "kn", "ml", "te"];
const localeNames: Record<string, string> = {
  en: "English",
  ta: "Tamil",
  hi: "हिंदी",
  kn: "ಕನ್ನಡ",
  ml: "മലയാളം",
  te: "తెలుగു",
};

export default function Navigation({ locale = "en" }: { locale?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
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
    { label: "Teams", href: `/${currentLocale}/teams` },
    { label: "Profile", href: `/${currentLocale}/profile` },
    { label: "Settings", href: `/${currentLocale}/settings` },
  ];

  const profileItems = [
    { label: "Profile", href: `/${currentLocale}/profile`, icon: User },
    { label: "Settings", href: `/${currentLocale}/settings`, icon: Settings },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-gradient-to-r from-transparent via-primary-500/20 to-transparent dark:border-primary-500/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={`/${currentLocale}`}
          className="flex items-center gap-2 font-bold text-2xl group cursor-pointer"
        >
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="p-2 bg-gradient-primary rounded-lg shadow-glow-primary"
          >
            <Gamepad2 className="w-6 h-6 text-white" />
          </motion.div>
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            VortexGames
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.slice(1, -2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-medium transition-all duration-300 relative group ${
                pathname.includes(item.href.split("/").pop())
                  ? "text-primary-600 dark:text-accent-500"
                  : "text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-accent-500"
              }`}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-accent group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors hover:shadow-glow-accent"
          >
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent-600 rounded-full animate-pulse" />
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors hover:shadow-glow-primary"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-500" />
            ) : (
              <Moon className="w-5 h-5 text-blue-600" />
            )}
          </motion.button>

          {/* Language Selector */}
          <div className="hidden sm:block relative group">
            <motion.select
              whileHover={{ scale: 1.05 }}
              value={currentLocale}
              onChange={(e) => changeLocale(e.target.value)}
              className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm font-medium border-none cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors hover:shadow-glow-primary appearance-none"
            >
              {locales.map((locale) => (
                <option key={locale} value={locale}>
                  {localeNames[locale]}
                </option>
              ))}
            </motion.select>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="p-2 rounded-lg bg-gradient-primary hover:shadow-glow-primary transition-all duration-300"
            >
              <User className="w-5 h-5 text-white" />
            </motion.button>

            {/* Profile Dropdown Menu */}
            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
                >
                  {profileItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Icon className="w-4 h-4 text-primary-600 dark:text-accent-500" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                  <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300">
                    <LogOut className="w-4 h-4 text-red-600" />
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-gray-800"
          >
            <div className="px-6 py-4 space-y-3">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-accent-500 transition-colors"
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
