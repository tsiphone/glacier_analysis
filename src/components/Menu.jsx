import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Database,
  Activity,
  GitBranch,
  BarChart3,
  Play,
  Pause,
  RotateCcw,
  Radio,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'findings', code: '01', label: 'Findings & Action', icon: ShieldAlert },
  { id: 'dataset', code: '02', label: 'Dataset Scope', icon: Database },
  { id: 'eda', code: '03', label: 'Holographic EDA', icon: Activity },
  { id: 'methodology', code: '04', label: 'Cleaning & Tests', icon: GitBranch },
  { id: 'results', code: '05', label: 'Statistical Results', icon: BarChart3 },
];

export default function Menu({ activeTab, setActiveTab }) {
  // 10-minute (600 seconds) compact presentation timer
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const isWarning = secondsLeft <= 120 && secondsLeft > 0;
  const isExpired = secondsLeft === 0;

  const handleToggleTimer = () => {
    if (isExpired) {
      setSecondsLeft(600);
      setIsRunning(true);
    } else {
      setIsRunning((prev) => !prev);
    }
  };

  const handleResetTimer = (e) => {
    e.stopPropagation();
    setIsRunning(false);
    setSecondsLeft(600);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#07080a]/90 backdrop-blur-xl border-b border-zinc-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand / Briefing ID */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded border border-zinc-600/80 bg-zinc-900 flex items-center justify-center shadow-hud">
            <Radio className="w-3.5 h-3.5 text-zinc-200 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400">
                DAMO-500-15 // GROUP 2
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider bg-zinc-800/90 text-zinc-300 border border-zinc-700 rounded">
                HUD BRIEFING
              </span>
            </div>
            <p className="text-xs font-medium text-zinc-200 tracking-wide">
              Glacier Mass Loss Analytics (1957–2023)
            </p>
          </div>
        </div>

        {/* Navigation Submenus */}
        <nav className="flex items-center gap-1 overflow-x-auto max-w-full py-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-zinc-800/90 border border-zinc-500/70 rounded shadow-hud"
                  />
                )}
                <span className="relative z-10 font-mono text-[10px] text-zinc-400">
                  {item.code}
                </span>
                <Icon className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Compact Click-to-Start 10-Minute Presentation Timer */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleToggleTimer}
            title={isRunning ? 'Click to pause 10-min timer' : 'Click to start 10-min presentation timer'}
            className={`group flex items-center gap-2 px-2.5 py-1 rounded border text-xs font-mono transition-all ${
              isExpired
                ? 'bg-zinc-900 border-zinc-400 text-white animate-pulse'
                : isWarning
                ? 'bg-zinc-900 border-zinc-400 text-zinc-100'
                : isRunning
                ? 'bg-zinc-800/90 border-zinc-500 text-white shadow-hud'
                : 'bg-zinc-950/90 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
            }`}
          >
            {isRunning ? (
              <Pause className="w-3 h-3 text-zinc-200" />
            ) : (
              <Play className="w-3 h-3 text-zinc-300 group-hover:text-white" />
            )}
            <span className="tracking-wider font-semibold">
              {mins}:{secs}
            </span>
            <span className="text-[9px] uppercase tracking-widest text-zinc-500 hidden md:inline">
              {isRunning ? 'LIVE' : '10M'}
            </span>
          </button>

          {secondsLeft !== 600 && (
            <button
              onClick={handleResetTimer}
              title="Reset timer to 10:00"
              className="p-1.5 rounded border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
