import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Smartphone, CheckCircle2 } from 'lucide-react';
import { WORKSPACE_SCREENS } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';

const BADGE_TONES = {
  lime: 'bg-brand-lime-soft text-brand-lime border-brand-lime-border',
  sky: 'bg-brand-sky-soft text-brand-sky border-brand-sky-border',
  amber: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
  navy: 'bg-white/10 text-white border-white/20',
};

export default function WorkspaceShowcase() {
  const tabs = WORKSPACE_SCREENS.tabs;
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const [viewMode, setViewMode] = useState('desktop');

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <div className="space-y-6">
      {/* Screen Tabs + Desktop/Mobile Switch */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-brand-lime text-brand-navy-dark shadow-glowLime font-bold'
                    : 'bg-brand-navy-card border border-surface-border text-slate-300 hover:border-brand-sky hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded-xl border border-surface-border bg-brand-navy-card p-1 self-start">
          <button
            type="button"
            onClick={() => setViewMode('desktop')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === 'desktop'
                ? 'bg-brand-navy-inset text-white border border-brand-sky-border'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            Web Console
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mobile')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === 'mobile'
                ? 'bg-brand-navy-inset text-white border border-brand-sky-border'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Mobile App
          </button>
        </div>
      </div>

      {/* Interactive Preview Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeTab.id}-${viewMode}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="rounded-3xl border border-surface-border bg-brand-navy-card p-5 sm:p-8 shadow-elevated"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-surface-border">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-sky">
                Illustrative Workspace Module • {activeTab.label}
              </span>
              <h3 className="mt-1 font-heading text-xl sm:text-2xl font-extrabold text-white">
                {activeTab.title}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-slate-300 max-w-3xl">
                {activeTab.description}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-lime-soft border border-brand-lime-border px-3 py-1 text-xs font-bold text-brand-lime self-start">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Sample Preview UI
            </span>
          </div>

          {viewMode === 'desktop' ? (
            <div className="mt-6 space-y-5">
              {/* Top Metric Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeTab.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-surface-border bg-surface-canvas/80 p-4"
                  >
                    <div className="text-xs font-medium text-slate-400">{m.label}</div>
                    <div className="mt-1 font-heading text-base font-extrabold text-white">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Console Table Preview */}
              <div className="rounded-2xl border border-surface-border overflow-hidden">
                <div className="bg-brand-navy-inset px-4 py-3 text-xs font-semibold text-white flex items-center justify-between border-b border-surface-border">
                  <span>{BRAND_NAME} Web Console — {activeTab.label}</span>
                  <span className="text-brand-lime">Illustrative Records</span>
                </div>
                <div className="divide-y divide-surface-border bg-surface-canvas/60">
                  {activeTab.rows.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3.5 text-sm hover:bg-white/5 transition-colors"
                    >
                      <span className="font-semibold text-white">{row.col1}</span>
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className="text-xs text-slate-400 font-medium">{row.col2}</span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                            BADGE_TONES[row.tone] || BADGE_TONES.navy
                          }`}
                        >
                          {row.col3}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 flex justify-center">
              <div className="w-full max-w-xs rounded-[2rem] border-[5px] border-brand-sky/50 bg-surface-canvas p-4 shadow-soft space-y-3">
                <div className="mx-auto h-3 w-20 rounded-full bg-brand-navy-inset" />
                <div className="text-center">
                  <div className="text-[11px] font-bold uppercase text-brand-sky">
                    {BRAND_NAME} Mobile App
                  </div>
                  <div className="font-heading text-sm font-extrabold text-white">
                    {activeTab.label}
                  </div>
                </div>
                <div className="space-y-2">
                  {activeTab.rows.map((row, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-surface-border bg-brand-navy-card p-3 space-y-1"
                    >
                      <div className="text-xs font-bold text-white">{row.col1}</div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{row.col2}</span>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-bold ${
                            BADGE_TONES[row.tone] || BADGE_TONES.navy
                          }`}
                        >
                          {row.col3}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
