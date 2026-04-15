'use client';

import { motion } from 'framer-motion';

export function DCACard() {
  const milestones = [1, 5, 10, 15, 20, 25, 30];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-[480px] metal-card-raised"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-1.5 h-1.5 rounded-full bg-chrome-400" />
          <span className="text-xs font-medium tracking-[0.12em] uppercase text-chrome-500">
            DCA Strategy
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-chrome-600">
            <path d="M21 12a9 9 0 11-6.219-8.56" strokeLinecap="round" />
          </svg>
          <span className="text-xs font-mono text-chrome-600">recurring</span>
        </div>
      </div>

      {/* Strategy Config */}
      <div className="px-5 pb-4">
        <div className="flex items-center gap-2">
          <div className="rounded-lg px-3 py-2 bg-surface-1 border border-border-subtle">
            <div className="text-xs text-chrome-600 uppercase tracking-wider">Buy</div>
            <div className="text-base font-semibold text-chrome-200 stat-value">$10 USDC</div>
          </div>
          <svg width="16" height="10" viewBox="0 0 16 10" className="text-chrome-700 flex-shrink-0">
            <path d="M0 5h14m0 0l-3-3m3 3l-3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="rounded-lg px-3 py-2 bg-surface-1 border border-border-subtle">
            <div className="text-xs text-chrome-600 uppercase tracking-wider">Into</div>
            <div className="text-base font-semibold text-chrome-200">SOL</div>
          </div>
          <div className="rounded-lg px-3 py-2 bg-surface-1 border border-border-subtle">
            <div className="text-xs text-chrome-600 uppercase tracking-wider">Every</div>
            <div className="text-base font-semibold text-chrome-200">24h</div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-5 pb-4">
        <div className="rounded-lg bg-surface-1 border border-border-subtle p-3">
          <div className="relative h-6 flex items-center">
            {/* Track */}
            <div className="absolute left-0 right-0 h-px bg-chrome-800" />
            <motion.div
              className="absolute left-0 h-px bg-gradient-to-r from-chrome-500 to-chrome-700"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
            />

            {/* Dots */}
            <div className="relative flex justify-between w-full">
              {milestones.map((day, i) => (
                <motion.div
                  key={day}
                  className="flex flex-col items-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                >
                  <div className="w-2 h-2 rounded-full bg-surface-3 border border-chrome-600" />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex justify-between mt-1">
            {milestones.map((day) => (
              <span key={day} className="text-xs font-mono text-chrome-700 w-2 text-center">{day}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-5 pb-4 grid grid-cols-3 gap-2">
        {[
          { label: 'Total Investment', value: '$300' },
          { label: 'Duration', value: '30 days' },
          { label: 'Executions', value: '30' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg bg-surface-1 border border-border-subtle p-2.5">
            <div className="text-xs text-chrome-600 uppercase tracking-wider mb-0.5">{stat.label}</div>
            <div className="text-sm font-semibold text-chrome-300 stat-value">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-border-subtle flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-chrome-600" />
        <span className="text-xs text-chrome-700">Fully automated · runs on-chain</span>
      </div>
    </motion.div>
  );
}
