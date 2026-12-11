'use client';

import { ReactNode, useState } from 'react';
import { motion } from 'framer-motion';

interface Tab {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTabId?: string;
  variant?: 'underline' | 'pill' | 'button';
}

export function Tabs({
  tabs,
  defaultTabId,
  variant = 'pill',
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTabId || tabs[0]?.id);

  const activeTabContent = tabs.find(tab => tab.id === activeTab);

  const tabButtonClasses = {
    underline: 'pb-3 border-b-2 transition-colors font-semibold text-gray-300 hover:text-white data-[active="true"]:border-accent-500 data-[active="true"]:text-accent-300',
    pill: 'px-4 py-2 rounded-full font-semibold transition-all data-[active="true"]:bg-gradient-primary data-[active="true"]:text-white data-[active="true"]:shadow-glow-primary bg-white/10 text-gray-300 hover:bg-white/20',
    button: 'px-4 py-2 rounded-lg font-bold transition-all data-[active="true"]:bg-gradient-primary data-[active="true"]:text-white data-[active="true"]:shadow-lg bg-black/30 text-gray-300 hover:bg-black/50 border border-white/10 data-[active="true"]:border-transparent',
  };

  return (
    <div className="w-full">
      {/* Tab List */}
      <div className={`flex gap-2 mb-6 ${variant === 'underline' ? 'border-b border-white/10 overflow-x-auto' : ''}`}>
        {tabs.map(tab => (
          <motion.button
            key={tab.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab.id)}
            data-active={activeTab === tab.id}
            className={tabButtonClasses[variant]}
          >
            <span className="flex items-center gap-2">
              {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
              {tab.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        {activeTabContent?.content}
      </motion.div>
    </div>
  );
}
