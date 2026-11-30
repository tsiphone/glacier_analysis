import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingDown,
  ShieldCheck,
  Sparkles,
  Snowflake,
  Layers,
  Radar,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { GLACIER_SERIES, SUMMARY_STATS } from '../data/glacierData';

const FICTIONAL_SOLUTIONS = [
  {
    code: 'SOL-01',
    title: 'High-Altitude Reflective Blanket Grid',
    target: 'Primary Melt Zones (>3,500m)',
    impact: 'Est. −18% summer ablation',
    summary:
      'Deploy biodegradable white geotextile sheets over vulnerable glacier tongues during peak summer heatwaves to reflect solar radiation back into space.',
  },
  {
    code: 'SOL-02',
    title: 'Autonomous Meltwater Refreeze Pumps',
    target: 'Sub-Glacial Runoff Channels',
    impact: 'Est. +0.25 m w.e. winter retention',
    summary:
      'Solar-powered winter pumps circulate trapped sub-glacial meltwater back onto the surface freeze zone, thickening seasonal ice armor before spring.',
  },
  {
    code: 'SOL-03',
    title: 'Global Cryosphere Telemetry Network',
    target: '60+ Reference Mountain Basins',
    impact: '100% annual sensor coverage',
    summary:
      'Expand monitoring beyond the current 53–61 benchmark glaciers using low-orbit LiDAR drones so regional policy decisions rely on real-time ice volume.',
  },
];

export default function HeroFindings({ onNavigate }) {
  // Interactive year slider to animate the glacier cross-section diagram
  const [selectedIdx, setSelectedIdx] = useState(GLACIER_SERIES.length - 1);
  const currentPoint = GLACIER_SERIES[selectedIdx];

  // Calculate ice thickness visual percentage (from 100% in 1957 down to ~22% in 2023)
  const lossRatio = Math.min(Math.abs(currentPoint.balance) / 30, 1);
  const iceHeightPercent = Math.max(100 - lossRatio * 76, 20);
  const meltWaterHeight = Math.min(18 + lossRatio * 55, 74);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Top Executive Decision Banner */}
      <div className="hud-panel hud-corner rounded-lg p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-700 text-[11px] font-mono uppercase tracking-widest text-zinc-300">
              <Sparkles className="w-3.5 h-3.5 text-zinc-200" />
              Executive Summary & Final Decision
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
              Glaciers Lost Nearly 30 Metres of Water Equivalent Since 1957 — Immediate Adaptive Action Is Warranted.
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              In plain terms: if you melted the average ice lost per square metre across our tracked glaciers between 1957 and 2023, it would form a column of water{' '}
              <span className="text-white font-semibold">29.64 metres deep</span> (about the height of a 9-story building). The downward slide is virtually uninterrupted across all 67 years.
            </p>
          </div>

          {/* 3 Key Hero KPIs */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-3.5 text-center">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Net Loss</p>
              <p className="text-xl sm:text-2xl font-mono font-bold text-white mt-1">
                {SUMMARY_STATS.netLoss}
              </p>
              <p className="text-[11px] text-zinc-400 mt-0.5">m w.e. total</p>
            </div>
            <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-3.5 text-center">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Trend Link</p>
              <p className="text-xl sm:text-2xl font-mono font-bold text-white mt-1">
                {SUMMARY_STATS.spearmanR}
              </p>
              <p className="text-[11px] text-zinc-400 mt-0.5">Spearman rₛ</p>
            </div>
            <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-3.5 text-center">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Time Span</p>
              <p className="text-xl sm:text-2xl font-mono font-bold text-white mt-1">67 Yrs</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">1957 – 2023</p>
            </div>
          </div>
        </div>

        {/* Final Analytical Decision Callout */}
        <div className="mt-6 pt-5 border-t border-zinc-800/90 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-zinc-900/70 border border-zinc-700/70 rounded-lg p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-zinc-200 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">
                Final Research Decision (Responsible Verdict)
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                We confirm <strong className="text-white">overwhelming descriptive evidence</strong> of sustained glacier mass loss over time. Because each year’s cumulative balance builds on the previous year, we responsibly report this as a persistent historical decline rather than claiming standalone causal proof from time alone.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900/70 border border-zinc-700/70 rounded-lg p-4 flex items-start gap-3">
            <TrendingDown className="w-5 h-5 text-zinc-200 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">
                Why This Matters Now
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                Ice loss accelerated sharply after the mid-1990s: more than <strong className="text-white">60% of the total 67-year mass loss</strong> occurred in just the last 25 years (1998–2023), threatening downstream freshwater supplies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Animated Holographic Glacier Collapse Simulation + Proposed Solutions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Animated Glacier Cross-Section Diagram (5 cols) */}
        <div className="lg:col-span-5 hud-panel hud-corner rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                <Snowflake className="w-3.5 h-3.5 text-zinc-200" />
                Holographic Glacier Mass Simulation
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                ILLUSTRATIVE MODEL
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              Drag the timeline slider below to watch the simulated glacier shelf retreat and meltwater rise using real annual readings.
            </p>

            {/* SVG Holographic Glacier Diagram */}
            <div className="relative h-56 w-full rounded-lg bg-[#07080a] border border-zinc-800 overflow-hidden p-3">
              {/* Background Telemetry Grid */}
              <svg className="w-full h-full" viewBox="0 0 360 190">
                <defs>
                  <linearGradient id="iceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f4f4f5" stopOpacity="0.85" />
                    <stop offset="60%" stopColor="#a1a1aa" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#3f3f46" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4d4d8" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#18181b" stopOpacity="0.8" />
                  </linearGradient>
                </defs>

                {/* Altitude Reference Lines */}
                <line x1="10" y1="30" x2="350" y2="30" stroke="#27272a" strokeDasharray="3 3" />
                <text x="14" y="25" fill="#71717a" fontSize="8" fontFamily="monospace">
                  1957 BASELINE (0.00 m w.e.)
                </text>

                <line x1="10" y1="100" x2="350" y2="100" stroke="#27272a" strokeDasharray="3 3" />
                <text x="14" y="95" fill="#71717a" fontSize="8" fontFamily="monospace">
                  -15.0 m w.e. THRESHOLD
                </text>

                {/* Mountain Bedrock Polygon */}
                <polygon
                  points="0,185 0,65 85,115 190,155 360,175 360,185"
                  fill="#18181b"
                  stroke="#3f3f46"
                  strokeWidth="1"
                />

                {/* Animated Glacier Ice Mass */}
                <motion.polygon
                  animate={{
                    points: `10,45 ${45 + iceHeightPercent * 1.4},45 ${
                      80 + iceHeightPercent * 1.65
                    },${155 - iceHeightPercent * 0.45} 85,115 10,70`,
                  }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  fill="url(#iceGrad)"
                  stroke="#e4e4e7"
                  strokeWidth="1.5"
                />

                {/* Animated Falling Ice Calving Particles */}
                {lossRatio > 0.15 && (
                  <motion.circle
                    cx={82 + iceHeightPercent * 1.6}
                    cy={125}
                    r="2.2"
                    fill="#ffffff"
                    animate={{ y: [0, 32], opacity: [0.9, 0] }}
                    transition={{ repeat: Infinity, duration: 1.4, ease: 'easeIn' }}
                  />
                )}
                {lossRatio > 0.45 && (
                  <motion.circle
                    cx={74 + iceHeightPercent * 1.5}
                    cy={118}
                    r="1.8"
                    fill="#d4d4d8"
                    animate={{ y: [0, 38], opacity: [0.85, 0] }}
                    transition={{ repeat: Infinity, duration: 1.1, delay: 0.5, ease: 'easeIn' }}
                  />
                )}

                {/* Animated Meltwater Basin Level */}
                <motion.rect
                  x="175"
                  width="180"
                  animate={{
                    y: 180 - meltWaterHeight,
                    height: meltWaterHeight,
                  }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  fill="url(#waterGrad)"
                  stroke="#a1a1aa"
                  strokeWidth="1"
                />
                <text x="235" y="172" fill="#e4e4e7" fontSize="8" fontFamily="monospace">
                  MELTWATER RUNOFF
                </text>
              </svg>

              {/* HUD Overlay Readout */}
              <div className="absolute top-2.5 right-3 text-right font-mono">
                <div className="text-lg font-bold text-white">{currentPoint.year}</div>
                <div className="text-xs text-zinc-300">{currentPoint.balance.toFixed(3)} m w.e.</div>
                <div className="text-[10px] text-zinc-500">{currentPoint.obs} glaciers tracked</div>
              </div>
            </div>
          </div>

          {/* Interactive Year Scrubber */}
          <div className="mt-4 pt-3 border-t border-zinc-800/80">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1.5">
              <span className="flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3" /> Scrub Year: 1957 → 2023
              </span>
              <span className="text-zinc-200">
                Ice Retained: {Math.round(iceHeightPercent)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={GLACIER_SERIES.length - 1}
              value={selectedIdx}
              onChange={(e) => setSelectedIdx(Number(e.target.value))}
              className="w-full accent-zinc-200 bg-zinc-800 h-1.5 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Proposed Fictional Strategic Solutions (7 cols) */}
        <div className="lg:col-span-7 hud-panel hud-corner rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                <Radar className="w-3.5 h-3.5 text-zinc-200" />
                Proposed Strategic Interventions (Illustrative Concepts)
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                ACTION ROADMAP
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 mb-4">
              Based on our historical evidence of accelerated mass loss, Group 2 proposes three illustrative intervention pilots to slow summer melt and upgrade global monitoring:
            </p>

            <div className="space-y-3">
              {FICTIONAL_SOLUTIONS.map((sol, idx) => (
                <motion.div
                  key={sol.code}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-zinc-950/85 border border-zinc-800 hover:border-zinc-500/80 transition-colors rounded-lg p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-600">
                        {sol.code}
                      </span>
                      <h3 className="text-sm font-semibold text-white">{sol.title}</h3>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-300 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                      {sol.impact}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{sol.summary}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
            <span className="text-xs text-zinc-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> Next: How we verified the underlying data
            </span>
            <button
              onClick={() => onNavigate('dataset')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-zinc-200 text-black hover:bg-white text-xs font-semibold transition-colors"
            >
              Inspect Dataset Scope <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
