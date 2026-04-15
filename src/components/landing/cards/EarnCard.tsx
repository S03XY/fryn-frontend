'use client';

import { motion } from 'framer-motion';

const yields = [
  { token: 'SOL', apy: '8.2%', tvl: '$3.2B', utilization: 78 },
  { token: 'USDC', apy: '6.7%', tvl: '$1.8B', utilization: 64 },
  { token: 'JUP', apy: '5.4%', tvl: '$420M', utilization: 52 },
];

export function EarnCard() {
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
            Earn
          </span>
        </div>
        <span className="text-xs font-mono text-chrome-600">yield markets</span>
      </div>

      {/* Yield Table */}
      <div className="px-5 pb-4">
        <div className="rounded-lg bg-surface-1 border border-border-subtle overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-[1fr_70px_70px_80px] px-3 py-2 border-b border-border-subtle">
            <span className="text-xs text-chrome-600 uppercase tracking-wider">Asset</span>
            <span className="text-xs text-chrome-600 uppercase tracking-wider text-right">APY</span>
            <span className="text-xs text-chrome-600 uppercase tracking-wider text-right">TVL</span>
            <span className="text-xs text-chrome-600 uppercase tracking-wider text-right">Utilization</span>
          </div>

          {/* Rows */}
          {yields.map((y, i) => (
            <motion.div
              key={y.token}
              className="grid grid-cols-[1fr_70px_70px_80px] px-3 py-2.5 items-center border-b border-border-subtle last:border-b-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-surface-3 border border-border-default flex items-center justify-center">
                  <span className="text-xs font-bold text-chrome-400">{y.token[0]}</span>
                </div>
                <span className="text-sm font-medium text-chrome-300">{y.token}</span>
              </div>
              <span className="text-xs font-mono text-chrome-200 text-right stat-value font-semibold">
                {y.apy}
              </span>
              <span className="text-xs font-mono text-chrome-500 text-right stat-value">{y.tvl}</span>
              <div className="flex items-center justify-end gap-1.5">
                <div className="w-10 h-1 rounded-full bg-surface-3 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-chrome-500"
                    initial={{ width: '0%' }}
                    animate={{ width: `${y.utilization}%` }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-xs font-mono text-chrome-600 w-7 text-right">{y.utilization}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-border-subtle flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-chrome-600" />
        <span className="text-xs text-chrome-700">Non-custodial · withdraw anytime</span>
      </div>
    </motion.div>
  );
}
