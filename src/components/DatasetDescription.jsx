import React from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  Globe,
  AlertTriangle,
  CheckCircle2,
  Ruler,
  Calendar,
  Hash,
  ArrowRight,
} from 'lucide-react';
import { SUMMARY_STATS } from '../data/glacierData';

const VARIABLES = [
  {
    name: 'Year',
    scale: 'Discrete Numerical (Interval)',
    role: 'Time Index (X-Axis)',
    icon: Calendar,
    plainEnglish:
      'The calendar year of each measurement from 1957 to 2023—acting like a chronological timestamp for every annual snapshot.',
  },
  {
    name: 'Mean Cumulative Mass Balance',
    scale: 'Continuous Numerical (Interval)',
    role: 'Main Outcome (m w.e.)',
    icon: Ruler,
    plainEnglish:
      'A running scoreboard of ice gained or lost since 1956, measured in metres water equivalent (the depth of water left if the ice melted). Negative numbers mean net ice loss.',
  },
  {
    name: 'Number of Observations',
    scale: 'Discrete Numerical (Ratio)',
    role: 'Coverage Indicator',
    icon: Hash,
    plainEnglish:
      'How many benchmark glaciers were physically measured that year—growing from 12 glaciers in 1957 up to 61 in recent years.',
  },
];

export default function DatasetDescription({ onNavigate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Header Card */}
      <div className="hud-panel hud-corner rounded-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-zinc-200" />
            Section 02 // Dataset Description & Justification
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
            SOURCE: DATAHUB PUBLIC REPOSITORY
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold text-white">
          Where Did These Numbers Come From, and What Do They Measure?
        </h2>
        <p className="text-sm text-zinc-300 mt-2 max-w-3xl leading-relaxed">
          We selected the public <strong className="text-white">DataHub Glacier Mass Balance</strong> dataset because it provides nearly seven decades of standardized, objective environmental measurements rather than short-term weather fluctuations.
        </p>

        {/* Sample Size & Source Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase">
              <CheckCircle2 className="w-4 h-4 text-zinc-200" /> Analytical Sample Size
            </div>
            <div className="text-2xl font-mono font-bold text-white mt-1.5">
              n = {SUMMARY_STATS.analyticalCount} Years
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Covers <strong>1957–2023</strong> (from 68 raw rows; the 1956 zero-baseline row had no glacier count and was excluded).
            </p>
          </div>

          <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase">
              <Globe className="w-4 h-4 text-zinc-200" /> Unit of Analysis
            </div>
            <div className="text-2xl font-mono font-bold text-white mt-1.5">
              1 Row = 1 Year
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Each data point summarizes the global average across all tracked reference glaciers for that calendar year.
            </p>
          </div>

          <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase">
              <Ruler className="w-4 h-4 text-zinc-200" /> Measurement Unit
            </div>
            <div className="text-2xl font-mono font-bold text-white mt-1.5">
              m w.e.
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              <em>Metres water equivalent</em> converts ice loss into liquid water depth so glaciers of different densities compare fairly.
            </p>
          </div>
        </div>
      </div>

      {/* Variables Breakdown in Layman Terms */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {VARIABLES.map((v, idx) => {
          const Icon = v.icon;
          return (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="hud-panel hud-corner rounded-lg p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded bg-zinc-900 border border-zinc-700 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-zinc-200" />
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    {v.role}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white">{v.name}</h3>
                <p className="text-[11px] font-mono text-zinc-400 mt-0.5">{v.scale}</p>
                <p className="text-xs sm:text-sm text-zinc-300 mt-3 leading-relaxed">
                  {v.plainEnglish}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dataset Limitations Card */}
      <div className="hud-panel rounded-lg p-5 border-l-4 border-l-zinc-400">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-zinc-200" />
              Key Dataset Limitations (Transparency Check)
            </h3>
            <ul className="text-xs sm:text-sm text-zinc-300 space-y-1 list-disc list-inside">
              <li>
                <strong className="text-white">Aggregate averages only:</strong> Individual glacier names and regional breakdowns are not included in this file.
              </li>
              <li>
                <strong className="text-white">Changing sample coverage:</strong> Earlier decades tracked 12–15 glaciers, whereas modern decades track up to 61.
              </li>
              <li>
                <strong className="text-white">No climate drivers included:</strong> Temperature or CO₂ variables are absent, so this dataset tracks <em>what</em> happened over time, not <em>why</em>.
              </li>
            </ul>
          </div>
          <button
            onClick={() => onNavigate('eda')}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded bg-zinc-200 text-black hover:bg-white text-xs font-semibold transition-colors"
          >
            Open Holographic Charts <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
