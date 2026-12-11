"use client";

import { motion } from "framer-motion";
import { Gift, Gamepad2, Trophy, Zap } from "lucide-react";
import Navigation from "@/components/Navigation";
import { useParams } from "next/navigation";
import en from "@/messages/en.json";
import ta from "@/messages/ta.json";
import hi from "@/messages/hi.json";
import kn from "@/messages/kn.json";
import ml from "@/messages/ml.json";
import te from "@/messages/te.json";

const messages: Record<string, any> = { en, ta, hi, kn, ml, te };

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

function getMessage(locale: string, key: string): string {
  const msg = messages[locale] || messages.en;
  const keys = key.split(".");
  let value = msg;
  
  for (const k of keys) {
    value = value[k];
    if (!value) return key;
  }
  
  return value;
}

export default function Home() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-primary">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-10 left-10 w-72 h-72 bg-gradient-vortex rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-10 right-10 w-96 h-96 bg-secondary-500 rounded-full blur-3xl"
          />
        </div>

        {/* Hero Content */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white"
        >
          <motion.div variants={item} className="mb-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 tracking-tight">
              {getMessage(locale, "home.title")}
            </h1>
          </motion.div>

          <motion.div variants={item} className="mb-6">
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-secondary-200 mb-4">
              {getMessage(locale, "home.subtitle")}
            </p>
          </motion.div>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <button className="btn-primary px-8 py-4 text-lg font-bold">
              {getMessage(locale, "home.cta")}
            </button>
            <button className="btn-secondary px-8 py-4 text-lg font-bold bg-white/10 hover:bg-white/20">
              {getMessage(locale, "common.leaderboard")}
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-surface px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center mb-16 gradient-text"
          >
            {getMessage(locale, "home.featured")}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Gamepad2,
                label: "12 Games",
                value: "12+",
              },
              {
                icon: Trophy,
                label: "1000+ Achievements",
                value: "1000+",
              },
              {
                icon: Zap,
                label: "Live Players",
                value: "Live",
              },
              {
                icon: Gift,
                label: "Open Source",
                value: "GitHub",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="card text-center"
                >
                  <Icon className="w-12 h-12 mx-auto mb-4 text-primary-600 dark:text-primary-400" />
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get Pulled Into the Game
          </h2>
          <p className="text-xl mb-10 text-white/80">
            Start playing now and discover 12 amazing games in your language
          </p>
          <button className="bg-white text-primary-600 hover:bg-secondary-100 px-10 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105">
            Get Started
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">© 2024 VortexGames. All rights reserved.</p>
          <p className="text-sm">Get Pulled Into the Game</p>
        </div>
      </footer>
      </main>
    </>
  );
}
