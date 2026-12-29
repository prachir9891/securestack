import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Smartphone, CheckCircle2 } from 'lucide-react';
import { WORKSPACE_SCREENS } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';

const BADGE_TONES = {
  lime: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  sky: 'bg-blue-50 text-brand-royal border-blue-200',
  amber: 'bg-amber-50 text-amber-900 border-amber-200',
  navy: 'bg-slate-100 text-brand-deep border-slate-200',
};

export default function WorkspaceShowcase() {
  const tabs = WORKSPACE_SCREENS.tabs;
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const [viewMode, setViewMode] = useState('desktop');

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <div className="space-y-6">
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
                    ? 'bg-brand-deep text-white shadow-soft'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-royal hover:text-brand-deep'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setViewMode('desktop')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === 'desktop'
                ? 'bg-brand-deep text-white'
                : 'text-slate-600 hover:text-brand-deep'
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
                ? 'bg-brand-deep text-white'
                : 'text-slate-600 hover:text-brand-deep'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Mobile App
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeTab.id}-${viewMode}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-elevated"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-royal">
                Workspace Module • {activeTab.label}
              </span>
              <h3 className="mt-1 font-heading text-xl sm:text-2xl font-extrabold text-brand-deep">
                {activeTab.title}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
                {activeTab.description}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-brand-deep self-start">
              <CheckCircle2 className="h-3.5 w-3.5 text-brand-amber" />
              Live UI Preview
            </span>
          </div>

          {viewMode === 'desktop' ? (
            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeTab.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-slate-200 bg-surface-canvas p-4"
                  >
                    <div className="text-xs font-medium text-slate-500">{m.label}</div>
                    <div className="mt-1 font-heading text-base font-extrabold text-brand-deep">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="bg-brand-deep px-4 py-3 text-xs font-semibold text-white flex items-center justify-between">
                  <span>{BRAND_NAME} Web Console — {activeTab.label}</span>
                  <span className="text-brand-amber">Sample Records</span>
                </div>
                <div className="divide-y divide-slate-100 bg-white">
                  {activeTab.rows.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3.5 text-sm hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-semibold text-brand-deep">{row.col1}</span>
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className="text-xs text-slate-500 font-medium">{row.col2}</span>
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
              <div className="w-full max-w-xs rounded-[2rem] border-[5px] border-brand-deep bg-surface-canvas p-4 shadow-soft space-y-3">
                <div className="mx-auto h-3 w-20 rounded-full bg-brand-deep" />
                <div className="text-center">
                  <div className="text-[11px] font-bold uppercase text-brand-royal">
                    {BRAND_NAME} Mobile App
                  </div>
                  <div className="font-heading text-sm font-extrabold text-brand-deep">
                    {activeTab.label}
                  </div>
                </div>
                <div className="space-y-2">
                  {activeTab.rows.map((row, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-white p-3 space-y-1"
                    >
                      <div className="text-xs font-bold text-brand-deep">{row.col1}</div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">{row.col2}</span>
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
