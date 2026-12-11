'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import { Moon, Sun, User, Bell, Shield } from 'lucide-react';
import Navigation from '@/components/Navigation';

export default function SettingsPage() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('vortex-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(saved ? saved === 'dark' : prefersDark);

    const player = localStorage.getItem('vortex-player-name') || 'Anonymous';
    setPlayerName(player);

    const sound = localStorage.getItem('vortex-sound');
    setSoundEnabled(sound !== 'false');

    const notif = localStorage.getItem('vortex-notifications');
    setNotificationsEnabled(notif !== 'false');
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem('vortex-theme', newDark ? 'dark' : 'light');

    if (newDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleNameChange = (name: string) => {
    setPlayerName(name);
    localStorage.setItem('vortex-player-name', name);
  };

  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    localStorage.setItem('vortex-sound', String(newState));
  };

  const toggleNotifications = () => {
    const newState = !notificationsEnabled;
    setNotificationsEnabled(newState);
    localStorage.setItem('vortex-notifications', String(newState));
  };

  if (!mounted) return null;

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-white dark:bg-[#0f172a]">
        {/* Page Header */}
        <section className="py-12 bg-gradient-primary text-white px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold mb-4"
            >
              ⚙️ Settings
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/90"
            >
              Customize your VortexGames experience
            </motion.p>
          </div>
        </section>

        {/* Settings Content */}
        <section className="py-12 px-6">
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Player Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-white dark:bg-slate-800 rounded-xl border-2 border-muted"
            >
              <div className="flex items-center gap-3 mb-4">
                <User className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Player Profile</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Player Name</label>
                  <input
                    type="text"
                    value={playerName}
                    onChange={e => handleNameChange(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-muted rounded-lg focus:border-primary focus:outline-none transition-all"
                    placeholder="Enter your name..."
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Your name will appear on the leaderboard
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Theme Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-white dark:bg-slate-800 rounded-xl border-2 border-muted"
            >
              <div className="flex items-center gap-3 mb-4">
                {isDark ? (
                  <Moon className="w-6 h-6 text-primary" />
                ) : (
                  <Sun className="w-6 h-6 text-primary" />
                )}
                <h2 className="text-2xl font-bold">Appearance</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">
                      {isDark
                        ? 'Currently using dark theme'
                        : 'Currently using light theme'}
                    </p>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className={`w-14 h-8 rounded-full transition-all ${
                      isDark ? 'bg-primary' : 'bg-muted'
                    } flex items-center px-1`}
                  >
                    <div
                      className={`w-6 h-6 bg-white rounded-full transition-transform ${
                        isDark ? 'translate-x-6' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Sound Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-white dark:bg-slate-800 rounded-xl border-2 border-muted"
            >
              <div className="flex items-center gap-3 mb-4">
                <Bell className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Sound & Audio</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Game Sounds</p>
                    <p className="text-sm text-muted-foreground">
                      {soundEnabled
                        ? 'Sound effects enabled'
                        : 'Sound effects disabled'}
                    </p>
                  </div>
                  <button
                    onClick={toggleSound}
                    className={`w-14 h-8 rounded-full transition-all ${
                      soundEnabled ? 'bg-primary' : 'bg-muted'
                    } flex items-center px-1`}
                  >
                    <div
                      className={`w-6 h-6 bg-white rounded-full transition-transform ${
                        soundEnabled ? 'translate-x-6' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Notifications Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-white dark:bg-slate-800 rounded-xl border-2 border-muted"
            >
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Notifications</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Enable Notifications</p>
                    <p className="text-sm text-muted-foreground">
                      {notificationsEnabled
                        ? 'You will receive game notifications'
                        : 'Notifications disabled'}
                    </p>
                  </div>
                  <button
                    onClick={toggleNotifications}
                    className={`w-14 h-8 rounded-full transition-all ${
                      notificationsEnabled ? 'bg-primary' : 'bg-muted'
                    } flex items-center px-1`}
                  >
                    <div
                      className={`w-6 h-6 bg-white rounded-full transition-transform ${
                        notificationsEnabled ? 'translate-x-6' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-6 bg-primary/10 rounded-xl border-2 border-primary text-center"
            >
              <p className="font-semibold text-primary mb-2">VortexGames v1.0</p>
              <p className="text-sm text-muted-foreground">
                © 2024 VortexGames. All settings are saved locally.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Get Pulled Into the Game
              </p>
            </motion.div>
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
