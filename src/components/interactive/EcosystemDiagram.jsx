import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Layers, Landmark, Store, Users } from 'lucide-react';
import { ECOSYSTEM_DATA } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';

const ROLE_ICONS = {
  distributor: Building2,
  retailer: Store,
  lender: Landmark,
  customer: Users,
};

const ROLE_COLORS = {
  navy: 'bg-white text-brand-navy-dark border-white',
  lime: 'bg-brand-lime text-brand-navy-dark border-brand-lime',
  sky: 'bg-brand-sky text-brand-navy-dark border-brand-sky',
};

export default function EcosystemDiagram() {
  const [selectedId, setSelectedId] = useState(ECOSYSTEM_DATA.roles[0].id);
  const activeRole = ECOSYSTEM_DATA.roles.find((r) => r.id === selectedId) || ECOSYSTEM_DATA.roles[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Interactive Hub & Connected Nodes */}
      <div className="lg:col-span-7 relative rounded-3xl border border-surface-border bg-brand-navy-card p-6 sm:p-8 shadow-soft overflow-hidden">
        <div className="absolute inset-0 bg-grid-fintech opacity-70 pointer-events-none" />

        <div className="relative z-10">
          {/* Central Hub */}
          <div className="mx-auto max-w-xs rounded-2xl border border-brand-sky-border bg-brand-navy-inset px-5 py-4 text-center text-white shadow-elevated">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy-dark text-brand-lime mb-2 border border-brand-sky-border">
              <Layers className="h-5 w-5" />
            </div>
            <div className="font-heading text-base font-extrabold">{BRAND_NAME} Central Hub</div>
            <div className="text-xs text-slate-300 mt-0.5">
              Unified Ledger • Key Control • Policy Sync
            </div>
          </div>

          {/* Mobile Vertical Connector */}
          <div className="sm:hidden flex justify-center py-2" aria-hidden="true">
            <div className="h-6 w-0.5 bg-gradient-to-b from-white via-brand-sky to-brand-lime" />
          </div>

          {/* Animated SVG Connector Lines (Tablet & Desktop) */}
          <svg
            viewBox="0 0 600 84"
            className="hidden sm:block w-full h-20 my-1 overflow-visible"
            aria-hidden="true"
          >
            {[75, 225, 375, 525].map((targetX, index) => {
              const role = ECOSYSTEM_DATA.roles[index];
              const isSelected = role.id === selectedId;
              return (
                <g key={role.id}>
                  <path
                    d={`M 300 0 C 300 42, ${targetX} 38, ${targetX} 84`}
                    fill="none"
                    stroke={isSelected ? '#80C327' : '#264B7F'}
                    strokeWidth={isSelected ? '3' : '2'}
                    strokeDasharray={isSelected ? '6 4' : 'none'}
                  />
                  {isSelected && (
                    <circle r="4.5" fill="#58A7E6">
                      <animateMotion
                        dur="1.6s"
                        repeatCount="indefinite"
                        path={`M 300 0 C 300 42, ${targetX} 38, ${targetX} 84`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* 4 Role Selector Nodes */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ECOSYSTEM_DATA.roles.map((role) => {
              const Icon = ROLE_ICONS[role.id] || Users;
              const isSelected = role.id === selectedId;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedId(role.id)}
                  className={`group rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-brand-lime bg-brand-navy-inset shadow-soft -translate-y-1'
                      : 'border-surface-border bg-surface-canvas/70 hover:border-brand-sky hover:-translate-y-0.5'
                  }`}
                >
                  <div
                    className={`h-10 w-10 rounded-xl border flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105 ${
                      isSelected
                        ? ROLE_COLORS[role.color]
                        : 'bg-brand-navy-card text-brand-sky border-surface-border'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="font-heading font-bold text-sm text-white">{role.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{role.shortRole}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Role Responsibilities Detail Panel */}
      <div className="lg:col-span-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-brand-sky-border bg-brand-navy-card p-6 sm:p-8 shadow-elevated"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-lime-soft border border-brand-lime-border px-3 py-1 text-xs font-bold text-brand-lime">
                {activeRole.shortRole}
              </span>
              <span className="text-xs font-semibold text-slate-400">Selected Role</span>
            </div>

            <h3 className="mt-4 font-heading text-2xl font-extrabold text-white">
              {activeRole.label}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              {activeRole.summary}
            </p>

            <div className="mt-6 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-brand-sky">
                Key Responsibilities
              </div>
              {activeRole.responsibilities.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-lime mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-surface-border">
              <Link
                to={activeRole.route}
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-lime hover:text-lime-300 transition-colors"
              >
                View {activeRole.label} Workflow
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
