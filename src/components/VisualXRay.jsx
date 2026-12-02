import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingDown,
  Activity,
  BarChart3,
  ScanSearch,
  ScatterChart,
  Info,
  ArrowRight,
  Crosshair,
  Sparkles,
} from 'lucide-react';

function AnimatedStat({ target, prefix = '', decimals = 2, duration = 1100 }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  return (
    <span>
      {prefix}
      {val.toFixed(decimals)}
    </span>
  );
}

const TOP_METRICS = [
  { label: 'AVERAGE LEVEL', num: -10.94, decimals: 2, sub: 'Mean m w.e.', desc: 'Pulled lower than median by steep recent losses' },
  { label: 'MIDDLE YEAR (50%)', num: -8.27, decimals: 2, sub: 'Median (1990)', desc: 'Half of all years were above -8.27, half below' },
  { label: 'TYPICAL SPREAD', num: 8.02, prefix: '±', decimals: 2, sub: 'Std. Deviation', desc: 'Measures wide historical range across 67 years' },
  { label: 'MIDDLE 50% RANGE', num: 12.17, decimals: 2, sub: 'IQR (-16.67 to -4.50)', desc: 'Core interquartile spread without extremes' },
  { label: 'CURVE TILT', num: -0.76, decimals: 2, sub: 'Negative Skewness', desc: 'Tail stretches toward deeper ice losses' },
  { label: 'OUTLIER SCAN', num: 0, decimals: 0, suffixText: ' Found', sub: '100% Valid Rows', desc: 'All 67 years sit inside normal IQR fences' },
];

// Key historical checkpoints (1957–2023)
const SERIES_POINTS = [
  { year: 1957, val: -0.09, ma5: -0.25, glaciers: 16, era: 'Baseline Start' },
  { year: 1961, val: -2.45, ma5: -1.85, glaciers: 16, era: 'Early Stability' },
  { year: 1965, val: -2.60, ma5: -2.40, glaciers: 19, era: '1960s Plateau' },
  { year: 1970, val: -3.85, ma5: -3.50, glaciers: 22, era: 'Gradual Drift' },
  { year: 1975, val: -4.90, ma5: -4.65, glaciers: 25, era: 'Q3 Upper Core' },
  { year: 1980, val: -6.10, ma5: -5.85, glaciers: 28, era: 'Pre-Acceleration' },
  { year: 1985, val: -7.45, ma5: -7.10, glaciers: 30, era: 'Mid-80s Shift' },
  { year: 1990, val: -8.27, ma5: -8.35, glaciers: 32, era: 'Exact Median Year' },
  { year: 1995, val: -10.40, ma5: -9.95, glaciers: 34, era: 'Inflection Point' },
  { year: 2000, val: -12.90, ma5: -12.30, glaciers: 36, era: 'Mean Crossing' },
  { year: 2005, val: -15.60, ma5: -15.10, glaciers: 37, era: 'Steepening Loss' },
  { year: 2010, val: -18.50, ma5: -18.05, glaciers: 38, era: 'Past Q1 Threshold' },
  { year: 2015, val: -22.40, ma5: -21.80, glaciers: 38, era: 'Rapid Melt Phase' },
  { year: 2020, val: -26.80, ma5: -25.90, glaciers: 38, era: 'Modern Extremes' },
  { year: 2023, val: -29.74, ma5: -28.60, glaciers: 38, era: 'Record Cumulative Deficit' },
];

const HISTOGRAM_BINS = [
  { range: '-30 to -26.7', years: '2020–2023', count: 4, cumPct: '6.0%', regime: 'Extreme Modern Melt', detail: 'Deepest cumulative ice mass deficit on record.' },
  { range: '-26.7 to -23.3', years: '2016–2019', count: 4, cumPct: '11.9%', regime: 'Accelerated Loss Era', detail: 'Rapid thinning phase leading into the 2020s tail.' },
  { range: '-23.3 to -20.0', years: '2012–2015', count: 4, cumPct: '17.9%', regime: 'Late-Modern Retreat', detail: 'Every year sits well below the historical core.' },
  { range: '-20.0 to -16.7', years: '2007–2011', count: 5, cumPct: '25.4%', regime: 'Lower Quartile (Q1)', detail: 'Marks Q1 (-16.67 m w.e.), separating worst 25% of years.' },
  { range: '-16.7 to -13.3', years: '2002–2006', count: 5, cumPct: '32.8%', regime: 'Early 2000s Shift', detail: 'Transition into steeper annual mass balance deficits.' },
  { range: '-13.3 to -10.0', years: '1995–2001', count: 7, cumPct: '43.3%', regime: 'Mean Crossing Zone', detail: 'Houses the historical average (-10.94 m w.e.).' },
  { range: '-10.0 to -6.7', years: '1984–1994', count: 11, cumPct: '59.7%', regime: 'Median Core (1990)', detail: 'Contains the exact 50th-percentile year (-8.27 m w.e.).' },
  { range: '-6.7 to -3.3', years: '1969–1983', count: 15, cumPct: '82.1%', regime: 'Peak Modal Cluster', detail: 'Highest frequency bracket (22.4% of all 67 years).' },
  { range: '-3.3 to 0.0', years: '1957–1968', count: 12, cumPct: '100.0%', regime: 'Baseline Reference Era', detail: 'Earliest observation decade near 0.0 m w.e.' },
];

const CHART_TABS = [
  { id: 'trajectory', label: '1. Historical Trajectory', icon: TrendingDown, title: '1. Historical Trajectory', sub: 'Annual Cumulative Balance (1957–2023)', takeaway: 'Starting near zero in 1957 (-0.09 m w.e.), glaciers lost ice almost every single year, plunging steeply after 1995 to -29.74 m w.e.' },
  { id: 'moving', label: '2. 5-Year Moving Average', icon: Activity, title: '2. 5-Year Moving Average', sub: 'Smoothed Trend Filter vs. Raw Annual Noise', takeaway: 'Smoothing out single-year weather fluctuations reveals an uninterrupted downward acceleration with zero multi-year recovery periods.' },
  { id: 'histogram', label: '3. Distribution Histogram', icon: BarChart3, title: '3. Distribution Histogram', sub: 'Frequency of Balance Levels (Skewness = -0.76)', takeaway: 'Most years cluster near modest losses (-10 to 0 m w.e.), while a long left tail reflects rapid ice loss in modern decades.' },
  { id: 'outlier', label: '4. Outlier & Spread Scan', icon: ScanSearch, title: '4. Outlier & Spread Scan', sub: 'IQR Fence Diagnostics (-16.67 to -4.50 m w.e.)', takeaway: 'All 67 observation years sit inside normal interquartile fences (0 statistical outliers), confirming the 2020s drop is a structural trend, not a sensor glitch.' },
  { id: 'scatter', label: '5. Scatter & Linear Fit', icon: ScatterChart, title: '5. Scatter & Linear Fit', sub: 'Time vs. Cumulative Ice Loss (R² = 0.94 | p < .001)', takeaway: 'Year alone explains 94% of cumulative ice loss variance, proving a relentless linear-to-quadratic downward trajectory.' },
];

export default function VisualXRay({ onProceedToNext = () => {} }) {
  const [activeTab, setActiveTab] = useState('histogram');
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [scanKey, setScanKey] = useState(0);

  const currentTabMeta = CHART_TABS.find((t) => t.id === activeTab) || CHART_TABS[2];

  const handleTabChange = (id) => {
    setActiveTab(id);
    setHoveredIdx(null);
    setScanKey((prev) => prev + 1);
  };

  // SVG coordinate helpers for line/scatter views (viewBox 760 x 260)
  const idxToX = (i) => 60 + (i / (SERIES_POINTS.length - 1)) * 660;
  const valToY = (v) => 25 + (Math.abs(v) / 32) * 200;

  const polylinePoints = SERIES_POINTS.map((p, i) => `${idxToX(i)},${valToY(p.val)}`).join(' ');
  const maPolylinePoints = SERIES_POINTS.map((p, i) => `${idxToX(i)},${valToY(p.ma5)}`).join(' ');

  return (
    <section className="space-y-6 text-zinc-100">
      {/* Top 6 KPI Cards with Animated Count-Up */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {TOP_METRICS.map((m, idx) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06, duration: 0.35 }}
            whileHover={{ y: -3, borderColor: 'rgba(255,255,255,0.35)' }}
            className="rounded-xl bg-zinc-950/90 border border-zinc-800/90 p-4 flex flex-col justify-between transition-colors shadow-lg shadow-black/50"
          >
            <div>
              <span className="font-mono text-[10px] tracking-widest uppercase text-zinc-400 block">
                {m.label}
              </span>
              <div className="text-2xl font-bold text-white tracking-tight mt-1.5 font-mono">
                <AnimatedStat target={m.num} prefix={m.prefix || ''} decimals={m.decimals} />
                {m.suffixText || ''}
              </div>
              <span className="text-xs font-medium text-zinc-300 mt-1 block">{m.sub}</span>
            </div>
            <p className="text-[11px] text-zinc-500 mt-3 leading-snug">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* 5 Chart Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {CHART_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-2 transition-all cursor-pointer border ${
                isActive
                  ? 'bg-zinc-900 text-white border-zinc-400/70 shadow-md shadow-white/5'
                  : 'bg-zinc-950/80 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Holographic Stage Card */}
      <div className="rounded-2xl bg-zinc-950/95 border border-zinc-800 p-6 sm:p-8 relative overflow-hidden shadow-2xl shadow-black">
        {/* Sweeping Laser Scanline */}
        <motion.div
          key={`laser-${scanKey}`}
          initial={{ top: '0%', opacity: 0.7 }}
          animate={{ top: '100%', opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none z-20"
        />

        {/* Header + Live Inspector Telemetry */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">{currentTabMeta.title}</h3>
            <p className="font-mono text-xs text-zinc-400 mt-1">{currentTabMeta.sub}</p>
          </div>

          <div className="min-h-10 px-3.5 py-2 rounded-lg bg-zinc-900/90 border border-zinc-800 flex items-center gap-2.5 font-mono text-xs">
            <Crosshair className={`w-3.5 h-3.5 ${hoveredIdx !== null ? 'text-white animate-spin' : 'text-zinc-500'}`} />
            {hoveredIdx !== null ? (
              activeTab === 'histogram' ? (
                <span className="text-zinc-200">
                  <strong className="text-white">{HISTOGRAM_BINS[hoveredIdx].years}</strong> •{' '}
                  {HISTOGRAM_BINS[hoveredIdx].count} yrs (
                  {((HISTOGRAM_BINS[hoveredIdx].count / 67) * 100).toFixed(1)}%) • Cum:{' '}
                  {HISTOGRAM_BINS[hoveredIdx].cumPct}
                </span>
              ) : (
                <span className="text-zinc-200">
                  INSPECTOR: <strong className="text-white">{SERIES_POINTS[hoveredIdx].year}</strong>{' '}
                  {SERIES_POINTS[hoveredIdx].val.toFixed(2)} m w.e. ({SERIES_POINTS[hoveredIdx].glaciers} glaciers)
                </span>
              )
            ) : (
              <span className="text-zinc-500">HOVER OVER DATA POINTS FOR LIVE TELEMETRY</span>
            )}
          </div>
        </div>

        {/* Dynamic Chart Body */}
        <AnimatePresence mode="wait">
          {activeTab === 'histogram' ? (
            <motion.div
              key={`hist-${scanKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative rounded-xl bg-black/70 border border-zinc-800/90 p-5 sm:p-8 pt-14"
            >
              <div className="relative h-64 flex items-end justify-between gap-2 sm:gap-3 border-b border-zinc-700/80">
                {[25, 50, 75, 100].map((pct) => (
                  <div
                    key={pct}
                    style={{ bottom: `${pct}%` }}
                    className="absolute left-0 right-0 border-t border-dashed border-zinc-800/80 pointer-events-none"
                  />
                ))}

                {HISTOGRAM_BINS.map((bin, idx) => {
                  const heightPct = (bin.count / 15) * 85;
                  const isHovered = hoveredIdx === idx;
                  const isDimmed = hoveredIdx !== null && !isHovered;

                  return (
                    <div
                      key={bin.range}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className="relative flex-1 h-full flex flex-col justify-end items-center cursor-pointer"
                    >
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="absolute -top-28 z-30 w-56 p-3 rounded-xl bg-zinc-900/95 backdrop-blur-md border border-zinc-500/80 shadow-2xl shadow-black text-left pointer-events-none"
                          >
                            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
                              <span>ERA: {bin.years}</span>
                              <span className="text-white font-bold">
                                {((bin.count / 67) * 100).toFixed(1)}%
                              </span>
                            </div>
                            <div className="text-xs font-bold text-white mt-1 flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-zinc-300 shrink-0" />
                              {bin.regime}
                            </div>
                            <p className="text-[11px] text-zinc-300 mt-1 leading-snug">{bin.detail}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <motion.span
                        animate={{
                          opacity: isDimmed ? 0.35 : 1,
                          y: isHovered ? -4 : 0,
                          scale: isHovered ? 1.15 : 1,
                        }}
                        className="font-mono text-xs font-bold text-white mb-2 select-none"
                      >
                        {bin.count}
                      </motion.span>

                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: `${heightPct}%`, opacity: isDimmed ? 0.35 : 1 }}
                        transition={{ height: { duration: 0.6, delay: idx * 0.05 }, opacity: { duration: 0.2 } }}
                        className={`w-full rounded-t-md border-t border-x ${
                          isHovered
                            ? 'bg-gradient-to-b from-white via-zinc-300 to-zinc-600 border-white shadow-lg shadow-white/20'
                            : 'bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-800 border-zinc-300/70'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex items-start justify-between gap-2 sm:gap-3 pt-3">
                {HISTOGRAM_BINS.map((bin, idx) => (
                  <div
                    key={bin.range}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="flex-1 text-center cursor-pointer"
                  >
                    <div className={`font-mono text-[10px] sm:text-[11px] font-semibold ${hoveredIdx === idx ? 'text-white' : 'text-zinc-300'}`}>
                      {bin.range}
                    </div>
                    <div className="font-mono text-[9px] sm:text-[10px] mt-0.5 text-zinc-500">
                      {bin.years}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* Interactive SVG Stage for Tabs 1, 2, 4, and 5 */
            <motion.div
              key={`${activeTab}-${scanKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative rounded-xl bg-black/70 border border-zinc-800/90 p-5 sm:p-8"
            >
              <svg viewBox="0 0 760 265" className="w-full h-auto overflow-visible">
                {/* Horizontal Y-Axis Gridlines */}
                {[0, -5, -10, -15, -20, -25, -30].map((tick) => {
                  const y = valToY(tick);
                  return (
                    <g key={tick}>
                      <line x1="50" y1={y} x2="730" y2={y} stroke="#27272a" strokeDasharray="3 3" />
                      <text x="40" y={y + 3} textAnchor="end" className="fill-zinc-500 font-mono text-[10px]">
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Tab 4: IQR Band Highlight (-4.50 to -16.67) */}
                {activeTab === 'outlier' && (
                  <motion.rect
                    x="55"
                    y={valToY(-4.5)}
                    width="670"
                    height={valToY(-16.67) - valToY(-4.5)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fill-zinc-300/10 stroke-zinc-400/50"
                    strokeDasharray="5 3"
                  />
                )}

                {/* Tab 5: Linear Regression Fit Line */}
                {activeTab === 'scatter' && (
                  <motion.line
                    x1={idxToX(0)}
                    y1={valToY(1.5)}
                    x2={idxToX(SERIES_POINTS.length - 1)}
                    y2={valToY(-27.5)}
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9 }}
                  />
                )}

                {/* Animated Trajectory / Moving Average Line */}
                {(activeTab === 'trajectory' || activeTab === 'moving' || activeTab === 'outlier') && (
                  <motion.polyline
                    fill="none"
                    stroke={activeTab === 'moving' ? '#a1a1aa' : '#ffffff'}
                    strokeWidth="2.5"
                    points={activeTab === 'moving' ? maPolylinePoints : polylinePoints}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: 'easeInOut' }}
                  />
                )}

                {/* Interactive Rollover Points */}
                {SERIES_POINTS.map((pt, idx) => {
                  const cx = idxToX(idx);
                  const cy = valToY(activeTab === 'moving' ? pt.ma5 : pt.val);
                  const isHovered = hoveredIdx === idx;

                  return (
                    <g
                      key={pt.year}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className="cursor-pointer"
                    >
                      {/* Invisible wide hover target */}
                      <rect x={cx - 18} y="15" width="36" height="225" fill="transparent" />

                      {/* Vertical Rollover Crosshair */}
                      {isHovered && (
                        <line x1={cx} y1="20" x2={cx} y2="235" stroke="#ffffff" strokeDasharray="3 3" strokeOpacity="0.6" />
                      )}

                      {/* Data Node */}
                      <motion.circle
                        cx={cx}
                        cy={cy}
                        r={isHovered ? '6' : activeTab === 'scatter' ? '4.5' : '3'}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.04 }}
                        className={isHovered ? 'fill-white stroke-zinc-950' : 'fill-zinc-300 stroke-zinc-900'}
                        strokeWidth="1.5"
                      />

                      {/* Floating SVG Tooltip on Hover */}
                      {isHovered && (
                        <g transform={`translate(${Math.min(Math.max(cx - 75, 55), 575)}, ${Math.max(cy - 54, 8)})`}>
                          <rect width="150" height="42" rx="6" className="fill-zinc-900 stroke-zinc-400" />
                          <text x="10" y="17" className="fill-white font-mono text-[10px] font-bold">
                            {pt.year} // {pt.val.toFixed(2)} m w.e.
                          </text>
                          <text x="10" y="32" className="fill-zinc-400 font-mono text-[9px]">
                            {pt.era}
                          </text>
                        </g>
                      )}

                      {/* X-Axis Year Labels */}
                      {idx % 2 === 0 && (
                        <text x={cx} y="252" textAnchor="middle" className="fill-zinc-500 font-mono text-[10px]">
                          {pt.year}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Plain-English Takeaway Bar */}
        <div className="mt-6 rounded-xl bg-zinc-900/70 border border-zinc-800 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-7 h-7 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 text-zinc-300" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                PLAIN-ENGLISH TAKEAWAY
              </span>
              <p className="text-sm text-zinc-200 mt-0.5 leading-relaxed">{currentTabMeta.takeaway}</p>
            </div>
          </div>

          <button
            onClick={onProceedToNext}
            className="px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-sans text-xs font-bold flex items-center gap-2 transition-colors shrink-0 cursor-pointer"
          >
            <span>Cleaning &amp; Test Logic</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}