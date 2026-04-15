'use client';

import { motion } from 'framer-motion';

interface Candle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface ChartAction {
  token?: string;
  days?: number;
  candles_count?: number;
  candles?: Candle[];
  high?: number;
  low?: number;
  open?: number;
  close?: number;
  change_pct?: string;
  message?: string;
}

export function ChartCard({ action }: { action: ChartAction }) {
  const candles = action.candles || [];
  if (candles.length < 2) return null;

  const high = action.high || Math.max(...candles.map((c) => c.high));
  const low = action.low || Math.min(...candles.map((c) => c.low));
  const open = action.open || candles[0].open;
  const close = action.close || candles[candles.length - 1].close;
  const change = close - open;
  const changePct = open > 0 ? (change / open) * 100 : 0;
  const isUp = change >= 0;

  const w = 500;
  const h = 160;
  const range = high - low || 1;
  const padTop = 10;
  const padBottom = 10;
  const chartH = h - padTop - padBottom;

  const toY = (price: number) => padTop + chartH - ((price - low) / range) * chartH;

  // Build line path from close prices
  const linePath = candles
    .map((c, i) => {
      const x = (i / (candles.length - 1)) * w;
      const y = toY(c.close);
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');

  // Area fill path
  const areaPath = `${linePath} L${w},${h} L0,${h} Z`;

  // Gradient IDs
  const gradId = `chart-grad-${action.token || 'x'}`;
  const lineColor = isUp ? 'rgba(52,211,153,0.7)' : 'rgba(248,113,113,0.6)';
  const fillTop = isUp ? 'rgba(52,211,153,0.12)' : 'rgba(248,113,113,0.1)';

  // Price grid lines
  const gridLines = 4;
  const gridPrices = Array.from({ length: gridLines }, (_, i) => low + (range / (gridLines - 1)) * i);

  return (
    <div
      className="rounded-2xl overflow-hidden mt-1"
      style={{
        background: 'linear-gradient(165deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)',
        border: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Header */}
      <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/[0.03]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium tracking-[0.08em] uppercase text-white/25">Chart</span>
          <span className="text-sm font-semibold text-chrome-300">{action.token}</span>
          <span className="text-xs text-chrome-600 font-mono">{action.days}d</span>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-sm font-mono font-semibold ${isUp ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
            {isUp ? '▲' : '▼'} {Math.abs(changePct).toFixed(2)}%
          </span>
        </div>
      </div>

      {/* Price stats */}
      <div className="px-4 pt-3 flex items-baseline gap-3">
        <span className="text-xl font-bold text-chrome-200 stat-value">${close.toFixed(2)}</span>
        <span className={`text-xs font-mono ${isUp ? 'text-emerald-400/60' : 'text-red-400/60'}`}>
          {isUp ? '+' : ''}{change.toFixed(2)} ({changePct >= 0 ? '+' : ''}{changePct.toFixed(2)}%)
        </span>
      </div>

      {/* Chart */}
      <div className="px-2 py-2">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: 160 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={fillTop} />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {gridPrices.map((price, i) => {
            const y = toY(price);
            return (
              <g key={i}>
                <line x1="0" y1={y} x2={w} y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4 4" />
                <text x={w - 4} y={y - 4} fill="rgba(255,255,255,0.12)" fontSize="9" fontFamily="monospace" textAnchor="end">
                  ${price.toFixed(2)}
                </text>
              </g>
            );
          })}

          {/* Area fill */}
          <motion.path
            d={areaPath}
            fill={`url(#${gradId})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />

          {/* Price line */}
          <motion.path
            d={linePath}
            fill="none"
            stroke={lineColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          {/* Current price dot */}
          <motion.circle
            cx={w}
            cy={toY(close)}
            r="3"
            fill={lineColor}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: 'spring' }}
          />
        </svg>
      </div>

      {/* Footer stats */}
      <div className="px-4 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
            <div className="text-xs text-chrome-700">Open</div>
            <div className="text-xs font-mono text-chrome-500">${open.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-chrome-700">High</div>
            <div className="text-xs font-mono text-emerald-400/50">${high.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-chrome-700">Low</div>
            <div className="text-xs font-mono text-red-400/50">${low.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-chrome-700">Close</div>
            <div className="text-xs font-mono text-chrome-400">${close.toFixed(2)}</div>
          </div>
        </div>
        <span className="text-xs text-chrome-700 font-mono">{candles.length} candles</span>
      </div>
    </div>
  );
}
