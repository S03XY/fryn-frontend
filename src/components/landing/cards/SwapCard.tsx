'use client';

import { motion } from 'framer-motion';

export function SwapCard() {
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
            Swap
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
          <span className="text-xs font-mono text-chrome-600">instant</span>
        </div>
      </div>

      {/* Swap Body */}
      <div className="px-5 pb-4">
        <div className="flex items-center gap-3">
          {/* From */}
          <div className="flex-1 rounded-lg p-3 bg-surface-1 border border-border-subtle">
            <div className="text-xs text-chrome-600 mb-1.5 uppercase tracking-wider">From</div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-surface-3 border border-border-default flex items-center justify-center">
                <span className="text-xs font-semibold text-chrome-300">$</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-chrome-200 stat-value">100</div>
                <div className="text-xs text-chrome-600 font-mono">USDC</div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border-default flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-chrome-500">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* To */}
          <div className="flex-1 rounded-lg p-3 bg-surface-1 border border-border-subtle">
            <div className="text-xs text-chrome-600 mb-1.5 uppercase tracking-wider">To</div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-surface-3 border border-border-default flex items-center justify-center">
                <span className="text-xs font-semibold text-chrome-300">◎</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-chrome-200 stat-value">0.76</div>
                <div className="text-xs text-chrome-600 font-mono">SOL</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="px-5 pb-4">
        <div className="rounded-lg bg-surface-1 border border-border-subtle divide-y divide-border-subtle">
          {[
            { label: 'Rate', value: '1 SOL = $131.42' },
            { label: 'Route', value: 'USDC → SOL via Raydium' },
            { label: 'Fee', value: '< $0.01', highlight: true },
            { label: 'Slippage', value: '0.3%' },
          ].map((row) => (
            <div key={row.label} className="flex justify-between px-3 py-2">
              <span className="text-xs text-chrome-600">{row.label}</span>
              <span className={`text-xs font-mono ${row.highlight ? 'text-emerald-400/70' : 'text-chrome-400'}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-border-subtle flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-chrome-600" />
        <span className="text-xs text-chrome-700">Best route across 20+ liquidity sources</span>
      </div>
    </motion.div>
  );
}
