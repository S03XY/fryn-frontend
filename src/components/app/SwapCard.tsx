'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SwapRoute {
  router: string;
  route: string;
  output_amount: number;
  output_usd: number;
  price_impact: string;
  is_best: boolean;
}

interface SwapAction {
  input?: string;
  output?: string;
  input_icon?: string;
  output_icon?: string;
  input_amount?: number;
  output_amount?: number;
  input_usd?: number;
  output_usd?: number;
  price_impact?: string;
  route?: string;
  router?: string;
  all_routes?: SwapRoute[];
  success?: boolean;
  broadcast_simulated?: boolean;
  tx_signature?: string;
}

// DEX logo colors for visual distinction
const ROUTER_COLORS: Record<string, string> = {
  'iris': 'from-blue-500/20 to-blue-600/10',
  'jupiterz': 'from-emerald-500/20 to-emerald-600/10',
  'dflow': 'from-purple-500/20 to-purple-600/10',
  'okx': 'from-amber-500/20 to-amber-600/10',
};

const DEX_COLORS: Record<string, string> = {
  'Raydium': '#7c3aed',
  'Orca': '#00b4d8',
  'Meteora': '#f59e0b',
  'Phoenix': '#ef4444',
  'BisonFi': '#22c55e',
  'GoonFi': '#06b6d4',
  'GoonFi V2': '#06b6d4',
  'JupiterZ': '#3b82f6',
  'Lifinity': '#a855f7',
};

export function SwapCard({ action }: { action: SwapAction }) {
  const [expanded, setExpanded] = useState(false);
  const routes = action.all_routes || [];
  const hasRoutes = routes.length > 1;

  return (
    <div
      className="rounded-xl overflow-hidden mt-1"
      style={{
        background: 'linear-gradient(165deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Header */}
      <div className="px-3.5 py-2 flex items-center justify-between border-b border-white/[0.04]">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <span className="text-xs font-medium tracking-[0.08em] uppercase text-white/25">Swap</span>
        </div>
        <div className="flex items-center gap-1.5">
          {action.success || action.output_amount ? (
            <>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
              <span className="text-xs font-mono text-emerald-400/50">
                {action.broadcast_simulated ? 'quoted' : 'confirmed'}
              </span>
            </>
          ) : (
            <span className="text-xs font-mono text-chrome-600">pending</span>
          )}
        </div>
      </div>

      {/* Swap visual */}
      <div className="px-3.5 py-3">
        <div className="flex items-center gap-3">
          {/* Input */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <TokenIcon icon={action.input_icon} symbol={action.input || '?'} />
              <div>
                <div className="text-lg font-bold text-white/85 stat-value">
                  {action.input_amount}
                  <span className="text-xs text-white/30 ml-1.5 font-normal">{action.input}</span>
                </div>
                {action.input_usd && (
                  <div className="text-xs text-white/20 font-mono">${action.input_usd}</div>
                )}
              </div>
            </div>
          </div>

          {/* Arrow */}
          <svg width="18" height="12" viewBox="0 0 18 12" className="text-white/10 flex-shrink-0">
            <path d="M0 6h16m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          {/* Output */}
          <div className="flex-1">
            <div className="flex items-center gap-2 justify-end mb-0.5">
              <div className="text-right">
                <div className="text-lg font-bold text-white/85 stat-value">
                  {action.output_amount}
                  <span className="text-xs text-white/30 ml-1.5 font-normal">{action.output}</span>
                </div>
                {action.output_usd && (
                  <div className="text-xs text-white/20 font-mono">${action.output_usd}</div>
                )}
              </div>
              <TokenIcon icon={action.output_icon} symbol={action.output || '?'} />
            </div>
          </div>
        </div>
      </div>

      {/* Best route */}
      <div className="px-3.5 pb-2">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <RouteLabel label={action.route || 'Unknown'} />
            <span className="text-white/15 font-mono">via {action.router}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/15 font-mono">{action.price_impact} impact</span>
            <span className="text-white/15 font-mono">0.5% slip</span>
          </div>
        </div>
      </div>

      {/* Route expander */}
      {hasRoutes && (
        <>
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full px-3.5 py-2 flex items-center justify-between border-t border-white/[0.03] cursor-pointer hover:bg-white/[0.01] transition-colors"
          >
            <span className="text-xs text-chrome-600">{routes.length} routes available</span>
            <motion.svg
              width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
              className="text-chrome-700"
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <path d="M2 4l3 3 3-3" />
            </motion.svg>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-3.5 pb-3 space-y-1.5">
                  {routes.map((r, i) => (
                    <motion.div
                      key={`${r.router}-${r.route}`}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors"
                      style={{
                        background: i === 0 ? 'rgba(52,211,153,0.04)' : 'rgba(255,255,255,0.01)',
                        border: `1px solid ${i === 0 ? 'rgba(52,211,153,0.08)' : 'rgba(255,255,255,0.03)'}`,
                      }}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {/* Rank */}
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${i === 0 ? 'bg-emerald-400/10' : 'bg-white/[0.03]'}`}>
                        <span className={`text-[9px] font-bold ${i === 0 ? 'text-emerald-400/60' : 'text-chrome-700'}`}>{i + 1}</span>
                      </div>

                      {/* Route info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <RouteLabel label={r.route} />
                          {i === 0 && <span className="text-xs font-mono text-emerald-400/50">best</span>}
                        </div>
                        <span className="text-xs text-chrome-700 font-mono">{r.router} · {r.price_impact} impact</span>
                      </div>

                      {/* Output */}
                      <div className="text-right flex-shrink-0">
                        <div className="text-xs font-mono font-semibold text-chrome-300">{r.output_amount}</div>
                        <div className="text-xs font-mono text-chrome-600">${r.output_usd}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

/** Token icon with fallback to letter */
function TokenIcon({ icon, symbol }: { icon?: string; symbol: string }) {
  if (icon) {
    return (
      <img
        src={icon}
        alt={symbol}
        className="w-7 h-7 rounded-full flex-shrink-0"
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden'); }}
      />
    );
  }
  return (
    <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
      <span className="text-xs font-bold text-white/40">{symbol[0]}</span>
    </div>
  );
}

/** Renders a DEX label with a colored dot */
function RouteLabel({ label }: { label: string }) {
  const parts = label.split(' → ');
  return (
    <div className="flex items-center gap-1">
      {parts.map((dex, i) => {
        const color = DEX_COLORS[dex] || '#71717a';
        return (
          <div key={i} className="flex items-center gap-1">
            {i > 0 && <span className="text-white/10 text-xs">→</span>}
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color, opacity: 0.6 }} />
            <span className="text-xs text-chrome-400 font-mono">{dex}</span>
          </div>
        );
      })}
    </div>
  );
}
