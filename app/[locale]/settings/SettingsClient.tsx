'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, User, Bell, Shield, Volume2, VolumeX, Eye, Lock, Trash2, FileText } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';

interface SettingsClientProps {
  locale: string;
}

export function SettingsClient({ locale }: SettingsClientProps) {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [visualEffects, setVisualEffects] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('vortex-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(saved ? saved === 'dark' : prefersDark);
    setPlayerName(localStorage.getItem('vortex-player-name') || 'Anonymous Player');
    setSoundEnabled(localStorage.getItem('vortex-sound') !== 'false');
    setMusicEnabled(localStorage.getItem('vortex-music') !== 'false');
    setVisualEffects(localStorage.getItem('vortex-visual-effects') !== 'false');
    setNotificationsEnabled(localStorage.getItem('vortex-notifications') !== 'false');
    setLanguage(localStorage.getItem('vortex-language') || 'en');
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

  const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onChange}
      className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
        enabled ? 'bg-gradient-primary shadow-glow-primary' : 'bg-white/10 border border-white/20'
      }`}
    >
      <motion.div animate={{ x: enabled ? 24 : 2 }} className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full" />
    </motion.button>
  );

  if (!mounted) return null;

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-gradient-dark dark:bg-black">
        {/* Hero Section */}
        <section className="relative py-16 px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-20 blur-3xl bg-gradient-primary pointer-events-none" />
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-black mb-4 bg-gradient-primary bg-clip-text text-transparent"
            >
              ⚙️ Settings
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-400"
            >
              Customize your VortexGames experience
            </motion.p>
          </div>
        </section>

        {/* Settings Grid */}
        <section className="py-12 px-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Profile Section */}
            <SettingSection icon={<User className="w-6 h-6" />} title="Player Profile" subtitle="Manage your account">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-300 uppercase mb-2 tracking-wider">Player Name</label>
                  <input
                    type="text"
                    value={playerName}
                    onChange={e => {
                      setPlayerName(e.target.value);
                      localStorage.setItem('vortex-player-name', e.target.value);
                    }}
                    className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-gray-500 focus:border-accent-500 focus:outline-none transition-all"
                    placeholder="Enter your name..."
                  />
                  <p className="text-xs text-gray-500 mt-2">This name appears on the global leaderboard</p>
                </div>
              </div>
            </SettingSection>

            {/* Display Settings */}
            <SettingSection icon={<Eye className="w-6 h-6" />} title="Display Settings" subtitle="Customize visuals">
              <div className="space-y-4">
                <SettingToggle
                  label="Dark Mode"
                  description={isDark ? 'Dark theme enabled' : 'Light theme enabled'}
                  icon={isDark ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-yellow-400" />}
                  enabled={isDark}
                  onChange={toggleTheme}
                  ToggleSwitch={ToggleSwitch}
                />
                <div className="pt-4 border-t border-white/10">
                  <label className="block text-sm font-bold text-white mb-2">Language</label>
                  <select
                    value={language}
                    onChange={e => {
                      setLanguage(e.target.value);
                      localStorage.setItem('vortex-language', e.target.value);
                    }}
                    className="w-full px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white font-semibold focus:border-accent-500 focus:outline-none cursor-pointer"
                  >
                    <option value="en">🇬🇧 English</option>
                    <option value="ta">🇮🇳 தமிழ் Tamil</option>
                    <option value="hi">🇮🇳 हिन्दी Hindi</option>
                    <option value="kn">🇮🇳 ಕನ್ನಡ Kannada</option>
                    <option value="ml">🇮🇳 മലയാളം Malayalam</option>
                    <option value="te">🇮🇳 తెలుగు Telugu</option>
                  </select>
                </div>
              </div>
            </SettingSection>

            {/* Game Settings */}
            <SettingSection icon={<Volume2 className="w-6 h-6" />} title="Game Settings" subtitle="Audio & effects">
              <div className="space-y-4">
                <SettingToggle
                  label="Sound Effects"
                  description={soundEnabled ? 'Enabled' : 'Disabled'}
                  icon={soundEnabled ? <Volume2 className="w-5 h-5 text-green-400" /> : <VolumeX className="w-5 h-5 text-gray-500" />}
                  enabled={soundEnabled}
                  onChange={() => {
                    setSoundEnabled(!soundEnabled);
                    localStorage.setItem('vortex-sound', String(!soundEnabled));
                  }}
                  ToggleSwitch={ToggleSwitch}
                />
                <SettingToggle
                  label="Background Music"
                  description={musicEnabled ? 'Enabled' : 'Disabled'}
                  icon={<div className="text-purple-400">🎵</div>}
                  enabled={musicEnabled}
                  onChange={() => {
                    setMusicEnabled(!musicEnabled);
                    localStorage.setItem('vortex-music', String(!musicEnabled));
                  }}
                  ToggleSwitch={ToggleSwitch}
                />
                <SettingToggle
                  label="Visual Effects"
                  description={visualEffects ? 'Enabled' : 'Disabled'}
                  icon={<div className="text-cyan-400">✨</div>}
                  enabled={visualEffects}
                  onChange={() => {
                    setVisualEffects(!visualEffects);
                    localStorage.setItem('vortex-visual-effects', String(!visualEffects));
                  }}
                  ToggleSwitch={ToggleSwitch}
                />
              </div>
            </SettingSection>

            {/* Notifications */}
            <SettingSection icon={<Bell className="w-6 h-6" />} title="Notifications" subtitle="Stay updated">
              <SettingToggle
                label="Enable Notifications"
                description={notificationsEnabled ? 'Enabled' : 'Disabled'}
                icon={<Bell className="w-5 h-5 text-orange-400" />}
                enabled={notificationsEnabled}
                onChange={() => {
                  setNotificationsEnabled(!notificationsEnabled);
                  localStorage.setItem('vortex-notifications', String(!notificationsEnabled));
                }}
                ToggleSwitch={ToggleSwitch}
              />
            </SettingSection>

            {/* Privacy & Security */}
            <SettingSection icon={<Lock className="w-6 h-6" />} title="Privacy & Security" subtitle="Manage security">
              <div className="space-y-3">
                <Button variant="ghost" fullWidth icon={<Lock className="w-5 h-5" />}>Change Password</Button>
                <Button variant="danger" fullWidth icon={<Trash2 className="w-5 h-5" />}>Delete Account</Button>
                <Button variant="ghost" fullWidth icon={<FileText className="w-5 h-5" />}>Privacy Policy</Button>
              </div>
            </SettingSection>

            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-8 rounded-2xl bg-gradient-to-r from-accent-500/10 to-primary-500/10 border border-accent-500/20"
            >
              <h2 className="text-2xl font-black text-white mb-4">About VortexGames</h2>
              <div className="space-y-2 text-sm text-gray-400">
                <p><span className="font-bold text-white">Version:</span> 1.0.0 Premium</p>
                <p><span className="font-bold text-white">Platform:</span> Next.js 16 + React 19</p>
                <p className="text-xs text-gray-500 pt-2 border-t border-white/10 mt-2">© 2024 VortexGames. Get Pulled Into the Game™</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 py-12 px-6 border-t border-white/10 bg-black/50">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <p className="text-gray-400">© 2024 VortexGames. All rights reserved.</p>
            <p className="text-sm text-gray-500">Get Pulled Into the Game</p>
          </div>
        </footer>
      </main>
    </>
  );
}

function SettingSection({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-accent-500/30 hover:bg-white/10 transition-all"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 rounded-lg bg-gradient-primary text-white">{icon}</div>
        <div>
          <h2 className="text-2xl font-black text-white">{title}</h2>
          <p className="text-sm text-gray-400">{subtitle}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

function SettingToggle({
  label,
  description,
  icon,
  enabled,
  onChange,
  ToggleSwitch,
}: {
  label: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
  onChange: () => void;
  ToggleSwitch: (props: any) => React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg border border-white/5">
      <div className="flex items-center gap-3">
        {icon}
        <div>
          <p className="font-bold text-white">{label}</p>
          <p className="text-xs text-gray-400">{description}</p>
        </div>
      </div>
      {ToggleSwitch({ enabled, onChange })}
    </div>
  );
}
