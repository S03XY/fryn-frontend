'use client';

import { motion } from 'framer-motion';

const holdings = [
  { token: 'SOL', pct: 62, value: '$3,005.34', change: '+2.4%', positive: true },
  { token: 'USDC', pct: 24, value: '$1,162.80', change: '0.0%', positive: true },
  { token: 'JUP', pct: 8, value: '$387.78', change: '+5.1%', positive: true },
  { token: 'BONK', pct: 6, value: '$291.40', change: '-1.2%', positive: false },
];

export function PortfolioCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-[480px] metal-card-raised"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-1">
        <div className="flex items-center gap-2.5">
          <div className="w-1.5 h-1.5 rounded-full bg-chrome-400" />
          <span className="text-xs font-medium tracking-[0.12em] uppercase text-chrome-500">
            Portfolio
          </span>
        </div>
        <span className="text-xs font-mono text-emerald-400/60">▲ 2.4% 24h</span>
      </div>

      {/* Total Value */}
      <div className="px-5 pb-4">
        <div className="text-2xl font-bold text-chrome-100 stat-value tracking-tight">
          $4,847.32
        </div>
        <div className="text-xs text-chrome-600 mt-0.5">Total Value</div>
      </div>

      {/* Holdings Table */}
      <div className="px-5 pb-4">
        <div className="rounded-lg bg-surface-1 border border-border-subtle overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr_80px_80px_60px] px-3 py-2 border-b border-border-subtle">
            <span className="text-xs text-chrome-600 uppercase tracking-wider">Asset</span>
            <span className="text-xs text-chrome-600 uppercase tracking-wider text-right">Value</span>
            <span className="text-xs text-chrome-600 uppercase tracking-wider text-right">24h</span>
            <span className="text-xs text-chrome-600 uppercase tracking-wider text-right">Alloc</span>
          </div>

          {/* Rows */}
          {holdings.map((h, i) => (
            <motion.div
              key={h.token}
              className="grid grid-cols-[1fr_80px_80px_60px] px-3 py-2.5 items-center border-b border-border-subtle last:border-b-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-surface-3 border border-border-default flex items-center justify-center">
                  <span className="text-xs font-bold text-chrome-400">{h.token[0]}</span>
                </div>
                <span className="text-sm font-medium text-chrome-300">{h.token}</span>
              </div>
              <span className="text-xs font-mono text-chrome-400 text-right stat-value">{h.value}</span>
              <span className={`text-xs font-mono text-right stat-value ${h.positive ? 'text-emerald-400/60' : 'text-red-400/60'}`}>
                {h.change}
              </span>
              <div className="flex items-center justify-end gap-1.5">
                <div className="w-8 h-1 rounded-full bg-surface-3 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-chrome-500"
                    initial={{ width: '0%' }}
                    animate={{ width: `${h.pct}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.08, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-xs font-mono text-chrome-600 w-6 text-right">{h.pct}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Active Strategies */}
      <div className="px-5 pb-4 flex gap-2">
        {['2 DCA Active', '1 Limit Order', '1 Earn Position'].map((s, i) => (
          <motion.div
            key={s}
            className="pill"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 + i * 0.08 }}
          >
            {s}
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-border-subtle flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-chrome-600" />
        <span className="text-xs text-chrome-700">Real-time · all positions tracked</span>
      </div>
    </motion.div>
  );
}
