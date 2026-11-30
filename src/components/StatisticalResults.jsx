import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle,
  AlertCircle,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { SUMMARY_STATS } from '../data/glacierData';

const RESULTS_TABLE = [
  {
    measure: 'Spearman Rank Correlation (rₛ)',
    role: 'Primary Monotonic Test (Left-Tailed, α = 0.05)',
    statistic: '-0.9991',
    effectSize: 'Near-Perfect Negative Association (|rₛ| = 0.999)',
    pValue: '5.762 × 10⁻⁹¹ (Nominal)',
    plainMeaning:
      'Almost every single year drops lower than the year before. A score of -1.000 means a 100% consistent downward rank order; we observed -0.9991.',
  },
  {
    measure: 'Pearson Linear Correlation (r)',
    role: 'Supplementary Linear Check (Left-Tailed)',
    statistic: '-0.9617',
    effectSize: 'Very Large Negative Linear Effect (r² = 0.925)',
    pValue: '1.529 × 10⁻³⁸ (Nominal)',
    plainMeaning:
      'Over 92% of the variation in cumulative ice balance aligns with a steady downward slope over time, slightly curved due to faster recent melting.',
  },
  {
    measure: '5-Year Trailing Moving Average',
    role: 'Time-Series Trend Filter (63 Windows)',
    statistic: '-1.388 → -27.653 m w.e.',
    effectSize: '-26.265 m w.e. Smoothed Shift',
    pValue: 'Descriptive Trend Metric',
    plainMeaning:
      'Even after smoothing out short-term cold or warm weather anomalies, the 5-year average plunges continuously across all 63 windows.',
  },
];

export default function StatisticalResults({ onNavigate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Top Section Header */}
      <div className="hud-panel hud-corner rounded-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-zinc-200" />
            Section 07 // Statistical Results & Plain-English Interpretation
          </span>
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
            HYPOTHESIS TEST: H₁: ρₛ &lt; 0 (LEFT-TAILED, α = 0.05)
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-semibold text-white">
          Test Statistics, Effect Sizes, and What the p-Values Really Tell Us
        </h2>
        <p className="text-sm text-zinc-300 mt-2 max-w-3xl leading-relaxed">
          Both correlation tests show an extraordinarily strong negative link between calendar year and glacier mass balance—meaning as time moves forward, cumulative glacier mass drops relentlessly.
        </p>

        {/* Animated Effect-Size Gauge Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {/* Spearman Gauge */}
          <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-zinc-300">SPEARMAN MONOTONIC STRENGTH (rₛ)</span>
              <span className="text-white font-bold text-base">{SUMMARY_STATS.spearmanR}</span>
            </div>
            <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 p-0.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '99.91%' }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-zinc-400 to-white rounded-full"
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1.5">
              <span>0.00 (No Trend)</span>
              <span>99.91% Rank Consistency</span>
              <span>-1.00 (Max Decline)</span>
            </div>
          </div>

          {/* Pearson Gauge */}
          <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-zinc-300">PEARSON LINEAR STRENGTH (r)</span>
              <span className="text-white font-bold text-base">{SUMMARY_STATS.pearsonR}</span>
            </div>
            <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 p-0.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '96.17%' }}
                transition={{ duration: 1.1, delay: 0.15, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-zinc-500 to-zinc-200 rounded-full"
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1.5">
              <span>0.00 (No Line)</span>
              <span>92.5% Variance Explained (r²)</span>
              <span>-1.00 (Straight Line)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Statistical Summary Table */}
      <div className="hud-panel hud-corner rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-900/95 border-b border-zinc-800 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                <th className="py-3 px-4">Statistical Measure</th>
                <th className="py-3 px-4">Test Statistic</th>
                <th className="py-3 px-4">Effect Size</th>
                <th className="py-3 px-4">p-Value Status</th>
                <th className="py-3 px-4">Layman Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-xs sm:text-sm">
              {RESULTS_TABLE.map((row, idx) => (
                <motion.tr
                  key={row.measure}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="hover:bg-zinc-900/50 transition-colors"
                >
                  <td className="py-3.5 px-4 align-top">
                    <div className="font-semibold text-white">{row.measure}</div>
                    <div className="text-[11px] font-mono text-zinc-400 mt-0.5">{row.role}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top font-mono font-bold text-white whitespace-nowrap">
                    {row.statistic}
                  </td>
                  <td className="py-3.5 px-4 align-top text-zinc-300">{row.effectSize}</td>
                  <td className="py-3.5 px-4 align-top font-mono text-xs text-zinc-300 whitespace-nowrap">
                    {row.pValue}
                  </td>
                  <td className="py-3.5 px-4 align-top text-zinc-300 leading-relaxed max-w-md">
                    {row.plainMeaning}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Hypothesis & Caveat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="hud-panel rounded-lg p-5 border-l-4 border-l-zinc-200">
          <h3 className="text-sm font-mono uppercase tracking-wider text-white flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-zinc-200" />
            Why We Call Nominal p-Values "Descriptive Only"
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            In standard statistics, a p-value below 0.05 means a pattern is unlikely to happen by random luck. Here, the nominal p-values are tiny (<span className="font-mono text-white">5.76 × 10⁻⁹¹</span>), but because cumulative mass balance adds each year onto the last, consecutive years are not independent. Responsible analytics requires stating clearly: <strong className="text-white">strong descriptive evidence is proven, while formal statistical significance remains unresolved under independent-sample rules.</strong>
          </p>
        </div>

        <div className="hud-panel rounded-lg p-5 border-l-4 border-l-zinc-500 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-white flex items-center gap-2 mb-2">
              <Compass className="w-4 h-4 text-zinc-200" />
              What the Coefficients Do NOT Mean
            </h3>
            <ul className="text-xs sm:text-sm text-zinc-300 space-y-1.5 list-disc list-inside">
              <li>
                <strong className="text-white">-0.9991 is not a percentage:</strong> It does not mean 99.9% of world ice has vanished; it measures how consistently the trend moves downward.
              </li>
              <li>
                <strong className="text-white">Time itself does not melt ice:</strong> Calendar year acts as a timeline marker for underlying climate drivers not stored in this CSV.
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
            <span className="text-xs text-zinc-400 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-zinc-300" /> End of Briefing
            </span>
            <button
              onClick={() => onNavigate('findings')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white text-xs font-medium transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Return to Executive Summary
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
