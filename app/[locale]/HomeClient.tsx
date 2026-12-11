'use client';

import { motion } from "framer-motion";
import { Gift, Gamepad2, Trophy, Zap, Users, Star, Shield } from "lucide-react";
import Navigation from "@/components/Navigation";
import Link from "next/link";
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
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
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

interface HomeClientProps {
  locale: string;
}

export function HomeClient({ locale }: HomeClientProps) {

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 w-full bg-gradient-dark dark:bg-black">
        {/* Hero Section with Vortex Background */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Multiple animated vortex layers */}
          <div className="absolute inset-0 opacity-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-vortex rounded-full blur-3xl"
            />
          </div>

          <div className="absolute inset-0 opacity-15">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-accent rounded-full blur-3xl"
            />
          </div>

          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 right-0 w-72 h-72 bg-purple-600 rounded-full blur-3xl"
            />
          </div>

          {/* Hero Content */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={container}
            className="relative z-10 max-w-5xl mx-auto px-6 text-center"
          >
            {/* Badge */}
            <motion.div variants={item} className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-accent-500/20 rounded-full border border-accent-500/50">
              <Zap className="w-4 h-4 text-accent-500" />
              <span className="text-accent-400 font-semibold text-sm">Premium Gaming Experience</span>
            </motion.div>

            {/* Main Heading with Neon Effect */}
            <motion.div variants={item} className="mb-6">
              <h1 className="text-6xl sm:text-7xl md:text-8xl font-black mb-4 tracking-tighter">
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Get Pulled
                </span>
                <br />
                <span className="bg-gradient-accent bg-clip-text text-transparent drop-shadow-lg">
                  Into the Game
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={item} className="mb-8">
              <p className="text-xl sm:text-2xl md:text-3xl font-light text-gray-300 mb-4 leading-relaxed max-w-3xl mx-auto">
                Experience 12 premium games, global leaderboards, and multiplayer teamplay in 6 languages
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link href={`/${locale}/games`}>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(124, 58, 237, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 text-lg font-bold bg-gradient-primary text-white rounded-lg shadow-glow-primary hover:shadow-lg transition-all duration-300"
                >
                  Play Now
                </motion.button>
              </Link>
              <Link href={`/${locale}/leaderboard`}>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 212, 255, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 text-lg font-bold bg-white/10 text-white border-2 border-accent-500 rounded-lg hover:bg-white/20 transition-all duration-300"
                >
                  View Rankings
                </motion.button>
              </Link>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={item} className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-around gap-8">
              {[
                { label: "Games", value: "12" },
                { label: "Languages", value: "6" },
                { label: "Global Rank", value: "Live" },
                { label: "Vulnerabilities", value: "0" },
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <p className="text-3xl font-black bg-gradient-accent bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-400 font-semibold mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-2 bg-accent-500 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-dark px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-black text-center mb-6 bg-gradient-primary bg-clip-text text-transparent"
            >
              Premium Features
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-center text-gray-400 text-lg max-w-2xl mx-auto mb-16"
            >
              Discover what makes VortexGames the ultimate gaming destination
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Gamepad2,
                  title: "12 Premium Games",
                  description: "Quiz, Memory, Sudoku, Hangman, and more with beautiful animations",
                },
                {
                  icon: Trophy,
                  title: "Global Leaderboard",
                  description: "Compete globally and track your rankings in real-time",
                },
                {
                  icon: Users,
                  title: "Team Play",
                  description: "Create teams and play cooperative multiplayer games together",
                },
                {
                  icon: Star,
                  title: "Achievements",
                  description: "Unlock badges and collect achievements as you progress",
                },
                {
                  icon: Zap,
                  title: "Lightning Fast",
                  description: "60fps animations and instant game loading across all devices",
                },
                {
                  icon: Shield,
                  title: "Secure & Fair",
                  description: "Anti-cheat protection and transparent game mechanics",
                },
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                    whileHover={{ y: -8 }}
                    className="p-6 bg-white/5 border border-white/10 rounded-lg hover:border-accent-500/50 hover:bg-white/10 transition-all duration-300 backdrop-blur"
                  >
                    <Icon className="w-10 h-10 text-accent-500 mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-black px-6 border-y border-white/10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { icon: Gamepad2, label: "Total Games", value: "12" },
                { icon: Gift, label: "Languages", value: "6" },
                { icon: Trophy, label: "Active Players", value: "24,832" },
                { icon: Zap, label: "Performance", value: "60 FPS" },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                  >
                    <Icon className="w-12 h-12 text-accent-500 mx-auto mb-4" />
                    <p className="text-4xl font-black bg-gradient-primary bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </p>
                    <p className="text-gray-500 font-semibold">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-40 -right-40 w-80 h-80 bg-accent-500 rounded-full blur-3xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center relative z-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Ready to Level Up?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join thousands of players worldwide and start your gaming journey today
            </p>
            <Link href={`/${locale}/games`}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-4 text-lg font-bold bg-white text-primary-600 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                Start Playing Now
              </motion.button>
            </Link>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="bg-black border-t border-white/10 text-gray-400 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div>
                <h3 className="text-white font-bold mb-4">VortexGames</h3>
                <p className="text-sm text-gray-500">Get Pulled Into the Game</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Games</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-accent-500 transition">All Games</a></li>
                  <li><a href="#" className="hover:text-accent-500 transition">New Releases</a></li>
                  <li><a href="#" className="hover:text-accent-500 transition">Popular</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Community</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-accent-500 transition">Leaderboard</a></li>
                  <li><a href="#" className="hover:text-accent-500 transition">Teams</a></li>
                  <li><a href="#" className="hover:text-accent-500 transition">Tournaments</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-accent-500 transition">Terms</a></li>
                  <li><a href="#" className="hover:text-accent-500 transition">Privacy</a></li>
                  <li><a href="#" className="hover:text-accent-500 transition">Contact</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 text-center">
              <p className="text-sm text-gray-500">
                © 2024 VortexGames. All rights reserved. | Made with ❤️ for gamers worldwide
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
