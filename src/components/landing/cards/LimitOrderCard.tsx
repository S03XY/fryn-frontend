'use client';

import { motion } from 'framer-motion';

export function LimitOrderCard() {
  const pricePoints = [131, 133, 130, 132, 128, 126, 129, 125, 123, 121, 120];
  const maxP = Math.max(...pricePoints);
  const minP = Math.min(...pricePoints) - 4;
  const range = maxP - minP;
  const w = 400;
  const h = 80;

  const pathD = pricePoints
    .map((p, i) => {
      const x = (i / (pricePoints.length - 1)) * w;
      const y = h - ((p - minP) / range) * h;
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');

  const triggerY = h - ((120 - minP) / range) * h;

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
            Limit Order
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-amber-400/60"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-xs font-mono text-chrome-600">watching</span>
        </div>
      </div>

      {/* Order Info */}
      <div className="px-5 pb-3">
        <div className="text-base font-semibold text-chrome-200 mb-2">BUY $500 → SOL</div>
        <div className="flex gap-4">
          <div className="rounded-lg bg-surface-1 border border-border-subtle px-3 py-2 flex-1">
            <div className="text-xs text-chrome-600 uppercase tracking-wider">Current</div>
            <div className="text-sm font-mono font-semibold text-chrome-300 stat-value">$131.42</div>
          </div>
          <div className="rounded-lg bg-surface-1 border border-border-subtle px-3 py-2 flex-1">
            <div className="text-xs text-chrome-600 uppercase tracking-wider">Trigger</div>
            <div className="text-sm font-mono font-semibold text-chrome-200 stat-value">$120.00</div>
          </div>
          <div className="rounded-lg bg-surface-1 border border-border-subtle px-3 py-2 flex-1">
            <div className="text-xs text-chrome-600 uppercase tracking-wider">Distance</div>
            <div className="text-sm font-mono font-semibold text-chrome-400 stat-value">-8.7%</div>
          </div>
        </div>
      </div>

      {/* Price Chart */}
      <div className="px-5 pb-4">
        <div className="rounded-lg bg-surface-1 border border-border-subtle p-3">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: 80 }}>
            {/* Trigger line */}
            <line
              x1="0" y1={triggerY} x2={w} y2={triggerY}
              stroke="rgba(161,161,170,0.15)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Price line */}
            <motion.path
              d={pathD}
              fill="none"
              stroke="rgba(212,212,216,0.4)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
            />

            {/* Area fill */}
            <motion.path
              d={`${pathD} L${w},${h} L0,${h} Z`}
              fill="url(#metalAreaGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            />

            {/* Target dot */}
            <motion.circle
              cx={w}
              cy={triggerY}
              r="3"
              fill="#a1a1aa"
              stroke="#27272a"
              strokeWidth="1.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
            />

            <defs>
              <linearGradient id="metalAreaGrad" x1="0" y1="0" x2="0" y2={h} gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(161,161,170,0.06)" />
                <stop offset="100%" stopColor="rgba(161,161,170,0)" />
              </linearGradient>
            </defs>
          </svg>

          <div className="flex justify-between mt-1">
            <span className="text-xs font-mono text-chrome-700">$131.42</span>
            <span className="text-xs font-mono text-chrome-600">$120.00 trigger</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-border-subtle flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-chrome-600" />
        <span className="text-xs text-chrome-700">Vault-secured · executes automatically</span>
      </div>
    </motion.div>
  );
}
