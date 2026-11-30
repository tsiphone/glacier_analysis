import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  TrendingDown,
  BarChart2,
  BoxSelect,
  ScatterChart,
  Layers,
  Info,
  ArrowRight,
} from 'lucide-react';
import { GLACIER_SERIES, SUMMARY_STATS, HISTOGRAM_BINS } from '../data/glacierData';

const VIEWS = [
  {
    id: 'timeseries',
    title: '1. Historical Trajectory',
    subtitle: 'Annual Cumulative Balance (1957–2023)',
    icon: TrendingDown,
    laymanNote:
      'Think of this line like a bank account balance that only goes down: starting near zero in 1957 (-0.094), glaciers lost ice almost every single year, plunging steeply after 1995 to -29.738 m w.e.',
  },
  {
    id: 'ma5',
    title: '2. 5-Year Moving Average',
    subtitle: 'Smoothed Trend (63 Complete Windows)',
    icon: Activity,
    laymanNote:
      'To filter out single-year weather noise, we averaged each year with the 4 years before it. The dashed holographic curve confirms a smooth, relentless downward trend from -1.39 to -27.65 m w.e.',
  },
  {
    id: 'histogram',
    title: '3. Distribution Histogram',
    subtitle: 'Frequency of Balance Levels (Skewness = -0.76)',
    icon: BarChart2,
    laymanNote:
      'Most years cluster near modest losses (-10 to 0 m w.e.), while a long tail stretches left toward deep losses (-30 m w.e.). That left tail reflects rapid ice loss in modern decades.',
  },
  {
    id: 'boxplot',
    title: '4. Outlier & Spread Scan',
    subtitle: 'IQR Boxplot & Fence Verification',
    icon: BoxSelect,
    laymanNote:
      'The middle 50% of all historical years fall between -16.67 and -4.50 m w.e. Every single year sits well inside normal statistical fences—meaning 0 extreme data glitches or outliers exist.',
  },
  {
    id: 'scatter',
    title: '5. Scatter & Linear Fit',
    subtitle: 'Curvature vs. Straight Line (Pearson r = -0.96)',
    icon: ScatterChart,
    laymanNote:
      'Comparing the dots against a straight reference line shows the drop is curved rather than flat—ice loss speeds up in later years, which is why rank-based correlation fits even better.',
  },
];

export default function VisualXRay({ onNavigate }) {
  const [activeView, setActiveView] = useState('timeseries');
  const [hoveredIdx, setHoveredIdx] = useState(GLACIER_SERIES.length - 1);

  const currentViewObj = VIEWS.find((v) => v.id === activeView);
  const activePoint = GLACIER_SERIES[hoveredIdx] || GLACIER_SERIES[GLACIER_SERIES.length - 1];

  // SVG coordinate helpers for 67-point series (width: 720, height: 270)
  const W = 720;
  const H = 270;
  const PAD_L = 52;
  const PAD_R = 24;
  const PAD_T = 22;
  const PAD_B = 34;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const getX = (idx) => PAD_L + (idx / (GLACIER_SERIES.length - 1)) * plotW;
  const getY = (val) => PAD_T + (Math.abs(val) / 32) * plotH; // 0 at top, -32 at bottom

  const mainPath = GLACIER_SERIES.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.balance).toFixed(1)}`
  ).join(' ');

  const areaPath = `${mainPath} L ${getX(GLACIER_SERIES.length - 1).toFixed(1)} ${
    H - PAD_B
  } L ${getX(0).toFixed(1)} ${H - PAD_B} Z`;

  const maPoints = GLACIER_SERIES.map((d, i) => ({ ...d, idx: i })).filter((d) => d.ma5 !== null);
  const maPath = maPoints
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(d.idx).toFixed(1)} ${getY(d.ma5).toFixed(1)}`)
    .join(' ');

  // Linear regression line endpoints (approx OLS: intercept ~ 2.26 at 1957 to -24.14 at 2023)
  const linStartY = getY(0);
  const linEndY = getY(-24.8);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Top Descriptive Stats Strip in Plain English */}
      <div className="hud-panel hud-corner rounded-lg p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-zinc-200" />
            Section 03 // Holographic Exploratory Data Analysis (EDA)
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
            5 INTERACTIVE TELEMETRY MODES
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {
              label: 'Average Level',
              val: '-10.94',
              sub: 'Mean m w.e.',
              tip: 'Pulled lower than median by steep recent losses',
            },
            {
              label: 'Middle Year (50%)',
              val: '-8.27',
              sub: 'Median (1990)',
              tip: 'Half of all years were above -8.27, half below',
            },
            {
              label: 'Typical Spread',
              val: '±8.02',
              sub: 'Std. Deviation',
              tip: 'Measures wide historical range across 67 years',
            },
            {
              label: 'Middle 50% Range',
              val: '12.17',
              sub: 'IQR (-16.67 to -4.50)',
              tip: 'Core interquartile spread without extremes',
            },
            {
              label: 'Curve Tilt',
              val: '-0.76',
              sub: 'Negative Skewness',
              tip: 'Tail stretches toward deeper ice losses',
            },
            {
              label: 'Outlier Scan',
              val: '0 Found',
              sub: '100% Valid Rows',
              tip: 'All 67 years sit inside normal IQR fences',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-3 hover:border-zinc-600 transition-colors"
            >
              <p className="text-[10px] font-mono uppercase text-zinc-400">{stat.label}</p>
              <p className="text-lg font-mono font-bold text-white mt-0.5">{stat.val}</p>
              <p className="text-[11px] text-zinc-300">{stat.sub}</p>
              <p className="text-[10px] text-zinc-500 mt-1 leading-snug">{stat.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Holographic Chart Switcher Tabs */}
      <div className="flex flex-wrap gap-2">
        {VIEWS.map((v) => {
          const Icon = v.icon;
          const active = activeView === v.id;
          return (
            <button
              key={v.id}
              onClick={() => setActiveView(v.id)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-medium flex items-center gap-2 transition-all ${
                active
                  ? 'bg-zinc-800 border-zinc-400 text-white shadow-hud'
                  : 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{v.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Holographic Viewport */}
      <div className="hud-panel hud-corner rounded-lg p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-zinc-800/80">
          <div>
            <h3 className="text-lg font-semibold text-white">{currentViewObj.title}</h3>
            <p className="text-xs font-mono text-zinc-400">{currentViewObj.subtitle}</p>
          </div>
          {(activeView === 'timeseries' || activeView === 'ma5' || activeView === 'scatter') && (
            <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded font-mono text-xs">
              <span className="text-zinc-400">INSPECTOR:</span>
              <span className="text-white font-bold">{activePoint.year}</span>
              <span className="text-zinc-300">{activePoint.balance.toFixed(3)} m w.e.</span>
              <span className="text-zinc-500">({activePoint.obs} glaciers)</span>
            </div>
          )}
        </div>

        {/* Animated Chart Canvas via AnimatePresence */}
        <div className="mt-4 relative bg-[#060709] border border-zinc-800/90 rounded-lg p-3 sm:p-4 overflow-hidden">
          <AnimatePresence mode="wait">
            {/* VIEW 1: HISTORICAL TIME SERIES */}
            {activeView === 'timeseries' && (
              <motion.div
                key="timeseries"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-64 sm:h-72 overflow-visible">
                  <defs>
                    <linearGradient id="holoArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e4e4e7" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#09090b" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Y-axis grid lines */}
                  {[0, -5, -10, -15, -20, -25, -30].map((val) => (
                    <g key={val}>
                      <line
                        x1={PAD_L}
                        y1={getY(val)}
                        x2={W - PAD_R}
                        y2={getY(val)}
                        stroke="#1f2229"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={PAD_L - 8}
                        y={getY(val) + 3}
                        textAnchor="end"
                        fill="#71717a"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* X-axis decade labels */}
                  {[1960, 1970, 1980, 1990, 2000, 2010, 2020].map((yr) => {
                    const idx = yr - 1957;
                    return (
                      <text
                        key={yr}
                        x={getX(idx)}
                        y={H - 10}
                        textAnchor="middle"
                        fill="#71717a"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {yr}
                      </text>
                    );
                  })}

                  {/* Animated Area + Line */}
                  <motion.path
                    d={areaPath}
                    fill="url(#holoArea)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                  <motion.path
                    d={mainPath}
                    fill="none"
                    stroke="#f4f4f5"
                    strokeWidth="2.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />

                  {/* Interactive Hover Targets */}
                  {GLACIER_SERIES.map((d, i) => (
                    <g
                      key={d.year}
                      onMouseEnter={() => setHoveredIdx(i)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={getX(i) - 5}
                        y={PAD_T}
                        width="10"
                        height={plotH}
                        fill="transparent"
                      />
                      {hoveredIdx === i && (
                        <>
                          <line
                            x1={getX(i)}
                            y1={PAD_T}
                            x2={getX(i)}
                            y2={H - PAD_B}
                            stroke="#a1a1aa"
                            strokeDasharray="2 2"
                          />
                          <circle
                            cx={getX(i)}
                            cy={getY(d.balance)}
                            r="5"
                            fill="#ffffff"
                            stroke="#09090b"
                            strokeWidth="2"
                          />
                        </>
                      )}
                    </g>
                  ))}
                </svg>
              </motion.div>
            )}

            {/* VIEW 2: 5-YEAR MOVING AVERAGE */}
            {activeView === 'ma5' && (
              <motion.div
                key="ma5"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-64 sm:h-72">
                  {[0, -10, -20, -30].map((val) => (
                    <g key={val}>
                      <line
                        x1={PAD_L}
                        y1={getY(val)}
                        x2={W - PAD_R}
                        y2={getY(val)}
                        stroke="#1f2229"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={PAD_L - 8}
                        y={getY(val) + 3}
                        textAnchor="end"
                        fill="#71717a"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {val}
                      </text>
                    </g>
                  ))}
                  {[1961, 1975, 1990, 2005, 2023].map((yr) => (
                    <text
                      key={yr}
                      x={getX(yr - 1957)}
                      y={H - 10}
                      textAnchor="middle"
                      fill="#71717a"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {yr}
                    </text>
                  ))}

                  {/* Raw Series (dimmed gray) */}
                  <path d={mainPath} fill="none" stroke="#52525b" strokeWidth="1.6" />

                  {/* Animated 5-Year Trailing Average (bright white dashed) */}
                  <motion.path
                    d={maPath}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.8"
                    strokeDasharray="6 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />

                  {/* Legend */}
                  <g transform={`translate(${PAD_L + 14}, ${H - 58})`}>
                    <line x1="0" y1="0" x2="22" y2="0" stroke="#71717a" strokeWidth="2" />
                    <text x="28" y="3" fill="#a1a1aa" fontSize="10" fontFamily="monospace">
                      Annual Balance
                    </text>
                    <line
                      x1="0"
                      y1="16"
                      x2="22"
                      y2="16"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                    />
                    <text x="28" y="19" fill="#ffffff" fontSize="10" fontFamily="monospace">
                      5-Year Trailing Average (-1.39 → -27.65 m w.e.)
                    </text>
                  </g>
                </svg>
              </motion.div>
            )}

            {/* VIEW 3: HISTOGRAM */}
            {activeView === 'histogram' && (
              <motion.div
                key="histogram"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="py-2"
              >
                <div className="grid grid-cols-9 gap-2 items-end h-56 pt-6 px-2 border-b border-zinc-800">
                  {HISTOGRAM_BINS.map((bin, idx) => {
                    const heightPct = (bin.count / 15) * 100;
                    return (
                      <div key={bin.range} className="flex flex-col items-center h-full justify-end">
                        <span className="text-xs font-mono text-white font-bold mb-1">
                          {bin.count}
                        </span>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPct}%` }}
                          transition={{ duration: 0.6, delay: idx * 0.06 }}
                          className="w-full rounded-t bg-gradient-to-t from-zinc-700/70 to-zinc-200/90 border border-zinc-400/60 shadow-hud"
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="grid grid-cols-9 gap-2 pt-2 px-2 text-center">
                  {HISTOGRAM_BINS.map((bin) => (
                    <div key={bin.range}>
                      <div className="text-[9px] font-mono text-zinc-300">{bin.range}</div>
                      <div className="text-[9px] text-zinc-500">{bin.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* VIEW 4: BOXPLOT & IQR OUTLIER SCAN */}
            {activeView === 'boxplot' && (
              <motion.div
                key="boxplot"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="py-4"
              >
                <svg viewBox="0 0 720 210" className="w-full h-52">
                  {/* Scale from -36 to +15 */}
                  {[-35, -30, -25, -20, -15, -10, -5, 0, 5, 10, 15].map((tick) => {
                    const xPos = 40 + ((tick + 36) / 51) * 640;
                    return (
                      <g key={tick}>
                        <line
                          x1={xPos}
                          y1="25"
                          x2={xPos}
                          y2="165"
                          stroke="#1f2229"
                          strokeDasharray="2 3"
                        />
                        <text
                          x={xPos}
                          y="185"
                          textAnchor="middle"
                          fill="#71717a"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  {/* Lower & Upper IQR Fences */}
                  {(() => {
                    const mapScale = (v) => 40 + ((v + 36) / 51) * 640;
                    const xLowFence = mapScale(SUMMARY_STATS.lowerFence);
                    const xMin = mapScale(SUMMARY_STATS.min);
                    const xQ1 = mapScale(SUMMARY_STATS.q1);
                    const xMed = mapScale(SUMMARY_STATS.median);
                    const xQ3 = mapScale(SUMMARY_STATS.q3);
                    const xMax = mapScale(SUMMARY_STATS.max);
                    const xHighFence = mapScale(SUMMARY_STATS.upperFence);

                    return (
                      <g>
                        {/* Fence markers */}
                        <line
                          x1={xLowFence}
                          y1="45"
                          x2={xLowFence}
                          y2="145"
                          stroke="#52525b"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={xLowFence}
                          y="38"
                          textAnchor="middle"
                          fill="#a1a1aa"
                          fontSize="9"
                          fontFamily="monospace"
                        >
                          Lower Fence (-34.93)
                        </text>

                        <line
                          x1={xHighFence}
                          y1="45"
                          x2={xHighFence}
                          y2="145"
                          stroke="#52525b"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={xHighFence}
                          y="38"
                          textAnchor="middle"
                          fill="#a1a1aa"
                          fontSize="9"
                          fontFamily="monospace"
                        >
                          Upper Fence (+13.76)
                        </text>

                        {/* Whiskers */}
                        <motion.line
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          x1={xMin}
                          y1="95"
                          x2={xMax}
                          y2="95"
                          stroke="#d4d4d8"
                          strokeWidth="2"
                        />
                        <line x1={xMin} y1="78" x2={xMin} y2="112" stroke="#ffffff" strokeWidth="2" />
                        <line x1={xMax} y1="78" x2={xMax} y2="112" stroke="#ffffff" strokeWidth="2" />

                        {/* IQR Box */}
                        <motion.rect
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.7 }}
                          x={xQ1}
                          y="65"
                          width={xQ3 - xQ1}
                          height="60"
                          fill="#27272a"
                          fillOpacity="0.85"
                          stroke="#f4f4f5"
                          strokeWidth="2"
                        />

                        {/* Median Line */}
                        <line
                          x1={xMed}
                          y1="65"
                          x2={xMed}
                          y2="125"
                          stroke="#ffffff"
                          strokeWidth="3.5"
                        />

                        {/* Value Callouts */}
                        <text x={xMin} y="130" textAnchor="middle" fill="#d4d4d8" fontSize="9" fontFamily="monospace">
                          Min: -29.74
                        </text>
                        <text x={xQ1} y="57" textAnchor="middle" fill="#d4d4d8" fontSize="9" fontFamily="monospace">
                          Q1: -16.67
                        </text>
                        <text x={xMed} y="142" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="monospace">
                          Med: -8.27
                        </text>
                        <text x={xQ3} y="57" textAnchor="middle" fill="#d4d4d8" fontSize="9" fontFamily="monospace">
                          Q3: -4.50
                        </text>
                        <text x={xMax} y="130" textAnchor="middle" fill="#d4d4d8" fontSize="9" fontFamily="monospace">
                          Max: -0.09
                        </text>
                      </g>
                    );
                  })()}
                </svg>
              </motion.div>
            )}

            {/* VIEW 5: SCATTERPLOT + LINEAR TRENDLINE */}
            {activeView === 'scatter' && (
              <motion.div
                key="scatter"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-64 sm:h-72">
                  {[0, -10, -20, -30].map((val) => (
                    <g key={val}>
                      <line
                        x1={PAD_L}
                        y1={getY(val)}
                        x2={W - PAD_R}
                        y2={getY(val)}
                        stroke="#1f2229"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={PAD_L - 8}
                        y={getY(val) + 3}
                        textAnchor="end"
                        fill="#71717a"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* Linear Reference Line */}
                  <motion.line
                    x1={getX(0)}
                    y1={linStartY}
                    x2={getX(GLACIER_SERIES.length - 1)}
                    y2={linEndY}
                    stroke="#71717a"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9 }}
                  />

                  {/* Animated Scatter Dots */}
                  {GLACIER_SERIES.map((d, i) => (
                    <motion.circle
                      key={d.year}
                      cx={getX(i)}
                      cy={getY(d.balance)}
                      r={hoveredIdx === i ? 5 : 3.2}
                      fill={hoveredIdx === i ? '#ffffff' : '#d4d4d8'}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.012 }}
                      onMouseEnter={() => setHoveredIdx(i)}
                      className="cursor-pointer"
                    />
                  ))}
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Layman Translation Footer */}
        <div className="mt-4 bg-zinc-900/80 border border-zinc-700/70 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-zinc-200 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                Plain-English Takeaway
              </span>
              <p className="text-xs sm:text-sm text-zinc-200 mt-0.5 leading-relaxed">
                {currentViewObj.laymanNote}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('methodology')}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-zinc-200 text-black hover:bg-white text-xs font-semibold transition-colors"
          >
            Cleaning & Test Logic <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
