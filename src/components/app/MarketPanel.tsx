'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useMarketData, TrendingToken } from '@/hooks/useMarketData';

// ─── Helpers ─────────────────────────────────────────────────────

function formatVol(v: number): string {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `$${(v / 1e3).toFixed(0)}K`;
  return v > 0 ? `$${v.toFixed(0)}` : '—';
}

function formatMcap(v: number): string {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  return v > 0 ? `$${(v / 1e3).toFixed(0)}K` : '—';
}

function Spark({ data, up }: { data: number[]; up: boolean }) {
  if (data.length < 2) return <div className="w-full h-full" />;
  const max = Math.max(...data), min = Math.min(...data), r = max - min || 1;
  const w = 80, h = 28;
  const d = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${(i / (data.length - 1)) * w},${h - ((v - min) / r) * h}`).join(' ');
  const areaD = `${d} L${w},${h} L0,${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="w-full h-full">
      <defs>
        <linearGradient id={`sg-${up ? 'up' : 'down'}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={up ? 'rgba(52,211,153,0.12)' : 'rgba(248,113,113,0.12)'} />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#sg-${up ? 'up' : 'down'})`} />
      <path d={d} fill="none" stroke={up ? 'rgba(52,211,153,0.6)' : 'rgba(248,113,113,0.5)'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Skeleton() {
  return (
    <div className="space-y-2">
      {[1, 2, 3].map((i) => (
        <div key={i} className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.03)' }}>
          <div className="p-3 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full skeleton-metal" />
              <div className="flex-1 space-y-1">
                <div className="h-3 w-16 skeleton-metal" />
                <div className="h-2.5 w-24 skeleton-metal" />
              </div>
              <div className="space-y-1 items-end flex flex-col">
                <div className="h-3 w-14 skeleton-metal" />
                <div className="h-2.5 w-10 skeleton-metal" />
              </div>
            </div>
            <div className="h-7 w-full skeleton-metal" />
            <div className="flex justify-between">
              <div className="h-2.5 w-16 skeleton-metal" />
              <div className="h-2.5 w-12 skeleton-metal" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Token Card ──────────────────────────────────────────────────

function TokenCard({ token, index }: { token: TrendingToken; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.04 * index, duration: 0.3 }}
      className="rounded-xl overflow-hidden group hover:translate-y-[-1px] transition-transform duration-300"
      style={{
        background: 'linear-gradient(165deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 1px 0 rgba(255,255,255,0.02) inset',
      }}
    >
      {/* Top highlight */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="p-3">
        {/* Header: icon + name + price */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {token.icon ? (
              <img
                src={token.icon}
                alt={token.symbol}
                width={28}
                height={28}
                className="w-7 h-7 rounded-full"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                <span className="text-xs font-bold text-chrome-400">{token.symbol[0]}</span>
              </div>
            )}
            <div>
              <div className="text-sm font-semibold text-chrome-200">{token.symbol}</div>
              <div className="text-xs text-chrome-700">{token.name}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-mono font-semibold text-chrome-200 stat-value">{token.priceFormatted}</div>
            <div className={`text-xs font-mono ${token.up ? 'text-emerald-400/60' : 'text-red-400/60'}`}>
              {token.up ? '▲' : '▼'} {Math.abs(token.change24h)}%
            </div>
          </div>
        </div>

        {/* Sparkline chart */}
        <div className="h-7 mb-2">
          <Spark data={token.sparkline} up={token.up} />
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-chrome-700">MCap</div>
            <div className="text-xs font-mono text-chrome-500">{formatMcap(token.mcap)}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-chrome-700">1h</div>
            <div className={`text-xs font-mono ${token.change1h >= 0 ? 'text-emerald-400/50' : 'text-red-400/50'}`}>
              {token.change1h >= 0 ? '+' : ''}{token.change1h.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Panel ───────────────────────────────────────────────────────

interface Props { open: boolean; onToggle: () => void }

export function MarketPanel({ open, onToggle }: Props) {
  const { tokens, earnRates, predictions, loading, lastUpdated } = useMarketData(30000);

  return (
    <motion.div
      className="h-full flex-shrink-0 relative z-30 flex"
      animate={{ width: open ? 300 : 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Toggle */}
      <motion.button
        onClick={onToggle}
        className="absolute top-1/2 -translate-y-1/2 z-40 w-6 h-12 flex items-center justify-center cursor-pointer"
        style={{ left: -13, background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px 0 0 8px', boxShadow: '-4px 0 12px rgba(0,0,0,0.3)' }}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
      >
        <motion.svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-chrome-500" animate={{ rotateY: open ? 0 : 180 }} transition={{ duration: 0.3 }}>
          <path d="M7 1l-4 4 4 4" />
        </motion.svg>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="h-full w-[300px] flex flex-col overflow-hidden"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.015) 0%, rgba(255,255,255,0.005) 100%)', borderLeft: '1px solid rgba(255,255,255,0.04)' }}
          >
            <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>

              {/* ── TRENDING TOKENS ── */}
              <div className="px-3 pt-4 pb-3">
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <div className="h-px w-4 bg-white/[0.12]" />
                    <span className="text-xs font-mono text-chrome-500 uppercase tracking-[0.1em]">Trending</span>
                  </div>
                  {lastUpdated ? (
                    <div className="flex items-center gap-1.5">
                      <motion.div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} />
                      <span className="text-xs text-chrome-700 font-mono">LIVE</span>
                    </div>
                  ) : (
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-amber-400/50" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }} />
                  )}
                </div>

                {tokens.length === 0 ? <Skeleton /> : (
                  <div className="space-y-2">
                    {tokens.map((t, i) => (
                      <TokenCard key={t.symbol} token={t} index={i} />
                    ))}
                  </div>
                )}
              </div>

              <div className="mx-4 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

              {/* ── PREDICTIONS ── */}
              <div className="px-3 pt-3 pb-3">
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className="h-px w-4 bg-white/[0.12]" />
                  <span className="text-xs font-mono text-chrome-500 uppercase tracking-[0.1em]">Predictions</span>
                </div>
                {predictions.length > 0 ? (
                  <div className="space-y-2">
                    {predictions.map((p, i) => (
                      <motion.div
                        key={p.id || i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.05 * i }}
                        className="rounded-xl overflow-hidden"
                        style={{ background: 'linear-gradient(165deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.006) 100%)', border: '1px solid rgba(255,255,255,0.04)' }}
                      >
                        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
                        {/* Image + title */}
                        <div className="p-3">
                          <div className="flex items-start gap-2.5 mb-2">
                            {p.imageUrl && (
                              <img src={p.imageUrl} alt="" className="w-8 h-8 rounded-lg object-cover flex-shrink-0" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs text-chrome-300 leading-snug line-clamp-2">{p.title}</div>
                              <div className="flex items-center gap-2 mt-1">
                                {p.isLive && <span className="text-xs font-mono text-emerald-400/60">LIVE</span>}
                                <span className="text-xs text-chrome-700 font-mono">{p.category}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-chrome-600 font-mono">{p.volume} vol</span>
                            <span className="text-xs text-chrome-700 font-mono">{p.marketsCount} markets</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : <Skeleton />}
              </div>

              <div className="mx-4 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

              {/* ── YIELDS ── */}
              <div className="px-3 pt-3 pb-4">
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className="h-px w-4 bg-white/[0.12]" />
                  <span className="text-xs font-mono text-chrome-500 uppercase tracking-[0.1em]">Top Yields</span>
                </div>
                {earnRates.length > 0 ? (
                  <div
                    className="rounded-xl overflow-hidden"
                    style={{ background: 'linear-gradient(165deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.006) 100%)', border: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <div className="h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
                    <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.03]">
                      <span className="text-xs text-chrome-700">Asset</span>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-chrome-700">TVL</span>
                        <span className="text-xs text-chrome-700 w-12 text-right">APY</span>
                      </div>
                    </div>
                    {earnRates.map((e, i) => (
                      <div
                        key={e.token}
                        className={`flex items-center justify-between px-3 py-2.5 hover:bg-white/[0.01] transition-colors ${i < earnRates.length - 1 ? 'border-b border-white/[0.02]' : ''}`}
                      >
                        <div className="flex items-center gap-2">
                          {e.icon ? (
                            <img src={e.icon} alt={e.token} className="w-5 h-5 rounded-full" onError={(ev) => { (ev.target as HTMLImageElement).style.display = 'none'; }} />
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
                              <span className="text-[8px] font-bold text-chrome-400">{e.token[0]}</span>
                            </div>
                          )}
                          <span className="text-xs font-medium text-chrome-400">{e.token}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-chrome-700 font-mono">{e.tvl || '—'}</span>
                          <span className="text-xs font-mono font-semibold text-chrome-300 w-12 text-right">{e.apy}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : <Skeleton />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
