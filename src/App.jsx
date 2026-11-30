import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Menu from './components/Menu';
import HeroFindings from './components/HeroFindings';
import DatasetDescription from './components/DatasetDescription';
import VisualXRay from './components/VisualXRay';
import CleaningAndTests from './components/CleaningAndTests';
import StatisticalResults from './components/StatisticalResults';

export default function App() {
  const [activeTab, setActiveTab] = useState('findings');

  return (
    <div className="min-h-screen bg-[#050506] text-zinc-200 hud-grid relative flex flex-col">
      {/* Subtle Holographic Scanline Overlay */}
      <div className="fixed inset-0 hud-scanlines pointer-events-none z-40 opacity-50" />

      {/* Top Holographic Header + 10-Minute Click-to-Start Timer */}
      <Menu activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Presentation Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'findings' && (
            <HeroFindings key="findings" onNavigate={setActiveTab} />
          )}
          {activeTab === 'dataset' && (
            <DatasetDescription key="dataset" onNavigate={setActiveTab} />
          )}
          {activeTab === 'eda' && (
            <VisualXRay key="eda" onNavigate={setActiveTab} />
          )}
          {activeTab === 'methodology' && (
            <CleaningAndTests key="methodology" onNavigate={setActiveTab} />
          )}
          {activeTab === 'results' && (
            <StatisticalResults key="results" onNavigate={setActiveTab} />
          )}
        </AnimatePresence>
      </main>

      {/* Compact Tech-Noir Footer */}
      <footer className="border-t border-zinc-900 bg-[#07080a]/90 py-3 px-4 sm:px-6 text-[11px] font-mono text-zinc-500 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            UNIVERSITY OF NIAGARA FALLS CANADA // PRINCIPLES OF ANALYTICS (DAMO-500-15)
          </span>
          <span>
            GROUP 2 // DATAHUB GLACIER MASS BALANCE (1957–2023, n = 67)
          </span>
        </div>
      </footer>
    </div>
  );
}
