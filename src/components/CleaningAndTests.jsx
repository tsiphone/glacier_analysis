import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Filter,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Scale,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';

const TEST_CANDIDATES = [
  {
    name: 'Spearman Rank Correlation (rₛ)',
    status: 'PRIMARY CHOICE',
    selected: true,
    plainReason:
      'Measures whether glacier mass consistently drops as years advance, even when the downward curve bends or accelerates. Does not require a bell-curve distribution.',
  },
  {
    name: 'Pearson Linear Correlation (r)',
    status: 'SECONDARY SUPPORT',
    selected: true,
    plainReason:
      'Measures how closely the data follows a straight line. Used alongside Spearman to quantify the overall straight-line drop.',
  },
  {
    name: 't-Tests / ANOVA / Chi-Square',
    status: 'RULED OUT',
    selected: false,
    plainReason:
      't-tests and ANOVA compare separate categories or groups, while Chi-square tests counts of categories. Our research tracks two continuous numbers (Year vs. Mass Balance) over time.',
  },
];

const ASSUMPTIONS = [
  {
    title: 'Normality Check',
    verdict: 'Violated (Handled)',
    badge: 'Shapiro–Wilk W = 0.91',
    icon: AlertTriangle,
    plainExplain:
      'The data is skewed rather than bell-shaped (p = 0.00013). We solved this by relying on Spearman rank correlation, which works cleanly without requiring a bell curve.',
  },
  {
    title: 'Equal Variance (Homogeneity)',
    verdict: 'Not Applicable',
    badge: 'Single Continuous Series',
    icon: CheckCircle2,
    plainExplain:
      'Tests like Levene’s check whether separate groups have equal spread. Because we analyze one continuous timeline rather than separate groups, this rule does not apply.',
  },
  {
    title: 'Observation Independence',
    verdict: 'Violated (Disclosed)',
    badge: 'Cumulative Time Series',
    icon: ShieldAlert,
    plainExplain:
      'Because each year’s cumulative balance adds onto the previous year’s total, consecutive rows are linked—not independent coin flips. Therefore, we do not use conventional p-values to claim formal significance.',
  },
];

export default function CleaningAndTests({ onNavigate }) {
  const [selectedTestIdx, setSelectedTestIdx] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Section 4: Data Cleaning Pipeline */}
      <div className="hud-panel hud-corner rounded-lg p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-zinc-200" />
            Section 04 // Data Cleaning & Quality Audit
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
            ZERO IMPUTATION // ZERO OUTLIERS REMOVED
          </span>
        </div>

        <h2 className="text-lg sm:text-xl font-semibold text-white">
          How We Prepared the Data Without Distorting History
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 mt-1 mb-4">
          Instead of inventing missing values or deleting extreme years, we applied a strict, transparent 3-step audit:
        </p>

        {/* Animated 3-Step Horizontal Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: 'STEP 01',
              title: '68 Raw Rows Inspected',
              metric: '1 Missing Cell Found',
              detail:
                'Checked the original CSV for duplicates, broken years, or formatting errors. Found 0 duplicate years and 0 gaps between 1956 and 2023.',
            },
            {
              step: 'STEP 02',
              title: '1956 Baseline Excluded',
              metric: 'n = 67 Clean Years',
              detail:
                'Removed 1956 solely because it is the zero starting reference point (0.000) with no glacier observation count recorded.',
            },
            {
              step: 'STEP 03',
              title: 'Outlier Fence Check',
              metric: '0 Outliers Flagged',
              detail:
                'Every single year from 1957 to 2023 fell inside standard IQR safety limits (-34.93 to +13.76 m w.e.), so all 67 real records were kept.',
            },
          ].map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12 }}
              className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-4"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-1.5">
                <span>{item.step}</span>
                <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-200 border border-zinc-700">
                  {item.metric}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section 5 & 6 Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section 5: Statistical Test Selection (5 cols) */}
        <div className="lg:col-span-5 hud-panel hud-corner rounded-lg p-5 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5 mb-2">
              <Scale className="w-3.5 h-3.5 text-zinc-200" />
              Section 05 // Choosing the Right Test
            </span>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-1">
              Why Correlation Beats Group Tests
            </h3>
            <p className="text-xs text-zinc-400 mb-4">
              Click each statistical method below to see why it was selected or rejected:
            </p>

            <div className="space-y-2.5">
              {TEST_CANDIDATES.map((t, idx) => (
                <button
                  key={t.name}
                  onClick={() => setSelectedTestIdx(idx)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedTestIdx === idx
                      ? 'bg-zinc-800/90 border-zinc-400 shadow-hud'
                      : 'bg-zinc-950/80 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5">
                      {t.selected ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-200 shrink-0" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      )}
                      {t.name}
                    </span>
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                        t.selected
                          ? 'bg-zinc-900 border-zinc-500 text-zinc-200'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTestIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 p-3.5 rounded-lg bg-zinc-900/90 border border-zinc-700 text-xs text-zinc-200 leading-relaxed"
            >
              <strong className="text-white block mb-1">
                {TEST_CANDIDATES[selectedTestIdx].name}:
              </strong>
              {TEST_CANDIDATES[selectedTestIdx].plainReason}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Section 6: Assumptions & Diagnostics (7 cols) */}
        <div className="lg:col-span-7 hud-panel hud-corner rounded-lg p-5 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5 mb-2">
              <ShieldAlert className="w-3.5 h-3.5 text-zinc-200" />
              Section 06 // Statistical Assumptions & Diagnostics
            </span>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-1">
              Honest Stress-Test of Our Statistical Rules
            </h3>
            <p className="text-xs text-zinc-400 mb-4">
              Every statistical test relies on background rules. Here is how our glacier timeline performed and how we addressed violations:
            </p>

            <div className="space-y-3">
              {ASSUMPTIONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-zinc-200" />
                        <span className="text-sm font-semibold text-white">{item.title}</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[10px]">
                        <span className="text-zinc-400">{item.badge}</span>
                        <span className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-600 text-zinc-200">
                          {item.verdict}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">{item.plainExplain}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
            <span className="text-xs text-zinc-400">
              Final Step: Exact test coefficients, effect sizes & p-value transparency
            </span>
            <button
              onClick={() => onNavigate('results')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-zinc-200 text-black hover:bg-white text-xs font-semibold transition-colors"
            >
              View Final Results <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
