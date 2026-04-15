'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PredictionEvent {
  id?: string;
  title?: string;
  category?: string;
  image?: string;
  is_live?: boolean;
  volume?: string;
  volume_24h?: string;
  markets_count?: number;
  yes_price?: number;
  no_price?: number;
  status?: string;
  tags?: string[];
}

interface PredictionAction {
  events?: PredictionEvent[];
  count?: number;
  category?: string;
  query?: string;
  message?: string;
  // Single event details
  id?: string;
  title?: string;
  markets?: any[];
  volume?: string;
  volume_24h?: string;
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  crypto: { bg: 'rgba(99,102,241,0.08)', text: 'text-indigo-400/70', dot: 'bg-indigo-400/50' },
  politics: { bg: 'rgba(239,68,68,0.08)', text: 'text-red-400/70', dot: 'bg-red-400/50' },
  sports: { bg: 'rgba(34,197,94,0.08)', text: 'text-green-400/70', dot: 'bg-green-400/50' },
  economics: { bg: 'rgba(251,191,36,0.08)', text: 'text-amber-400/70', dot: 'bg-amber-400/50' },
  culture: { bg: 'rgba(168,85,247,0.08)', text: 'text-purple-400/70', dot: 'bg-purple-400/50' },
  tech: { bg: 'rgba(6,182,212,0.08)', text: 'text-cyan-400/70', dot: 'bg-cyan-400/50' },
  esports: { bg: 'rgba(236,72,153,0.08)', text: 'text-pink-400/70', dot: 'bg-pink-400/50' },
};

function getCatStyle(cat: string) {
  return CATEGORY_COLORS[cat?.toLowerCase()] || { bg: 'rgba(161,161,170,0.08)', text: 'text-chrome-500', dot: 'bg-chrome-500' };
}

export function PredictionCard({ action }: { action: PredictionAction }) {
  const events = action.events || [];
  const [expanded, setExpanded] = useState(events.length <= 3);

  // Single event detail view
  if (action.markets && action.title) {
    return <EventDetailCard action={action} />;
  }

  // Event list view
  const displayEvents = expanded ? events : events.slice(0, 3);

  return (
    <div className="rounded-2xl overflow-hidden mt-1" style={{
      background: 'linear-gradient(165deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)',
      border: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Header */}
      <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/[0.03]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium tracking-[0.08em] uppercase text-white/25">Predictions</span>
          {action.category && action.category !== 'all' && (
            <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${getCatStyle(action.category).text}`} style={{ background: getCatStyle(action.category).bg }}>
              {action.category}
            </span>
          )}
        </div>
        <span className="text-xs font-mono text-chrome-600">{events.length} markets</span>
      </div>

      {/* Events */}
      <div className="divide-y divide-white/[0.02]">
        {displayEvents.map((event, i) => (
          <EventRow key={event.id || i} event={event} index={i} />
        ))}
      </div>

      {/* Show more */}
      {events.length > 3 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full px-4 py-2 text-xs text-chrome-600 hover:text-chrome-400 transition-colors border-t border-white/[0.03] cursor-pointer font-mono"
        >
          {expanded ? 'Show less' : `Show all ${events.length} markets`}
        </button>
      )}
    </div>
  );
}

function EventRow({ event, index }: { event: PredictionEvent; index: number }) {
  const cat = getCatStyle(event.category || '');
  const yesPrice = event.yes_price;
  const noPrice = event.no_price;
  const yesPct = yesPrice ? Math.round(yesPrice * 100) : null;
  const noPct = noPrice ? Math.round(noPrice * 100) : null;

  return (
    <motion.div
      className="px-4 py-3 hover:bg-white/[0.01] transition-colors"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <div className="flex items-start gap-3">
        {/* Image */}
        {event.image ? (
          <img src={event.image} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
        ) : (
          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: cat.bg }}>
            <span className={`text-xs font-bold ${cat.text}`}>{(event.category || '?')[0].toUpperCase()}</span>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs text-chrome-300 leading-snug line-clamp-2">{event.title}</div>
              <div className="flex items-center gap-2 mt-1">
                {event.is_live && (
                  <span className="flex items-center gap-1">
                    <motion.div className="w-1 h-1 rounded-full bg-emerald-400" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity }} />
                    <span className="text-xs font-mono text-emerald-400/60">LIVE</span>
                  </span>
                )}
                <div className={`w-1 h-1 rounded-full ${cat.dot}`} />
                <span className={`text-xs font-mono ${cat.text}`}>{event.category}</span>
                {event.volume && <span className="text-xs font-mono text-chrome-700">{event.volume}</span>}
              </div>
            </div>
          </div>

          {/* YES/NO bar */}
          {yesPct !== null && (
            <div className="mt-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden flex">
                  <motion.div
                    className="h-full rounded-l-full bg-emerald-400/30"
                    initial={{ width: 0 }}
                    animate={{ width: `${yesPct}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="h-full rounded-r-full bg-red-400/20"
                    initial={{ width: 0 }}
                    animate={{ width: `${noPct || 100 - yesPct}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                </div>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs font-mono text-emerald-400/50">YES {yesPct}%</span>
                <span className="text-xs font-mono text-red-400/40">NO {noPct || (100 - yesPct)}%</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function EventDetailCard({ action }: { action: PredictionAction }) {
  const markets = action.markets || [];

  return (
    <div className="rounded-2xl overflow-hidden mt-1" style={{
      background: 'linear-gradient(165deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)',
      border: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="px-4 py-3 border-b border-white/[0.03]">
        <div className="text-sm text-chrome-300 font-medium">{action.title}</div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs font-mono text-chrome-600">{markets.length} markets</span>
          {action.volume && <span className="text-xs font-mono text-chrome-700">{action.volume} vol</span>}
        </div>
      </div>

      <div className="divide-y divide-white/[0.02]">
        {markets.map((m: any, i: number) => {
          const yesPct = m.yes_price ? Math.round(m.yes_price * 100) : null;
          return (
            <motion.div
              key={m.market_id || i}
              className="px-4 py-2.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-chrome-400">{m.title}</span>
                <span className={`text-xs font-mono ${m.status === 'open' ? 'text-emerald-400/50' : 'text-chrome-700'}`}>{m.status}</span>
              </div>
              {yesPct !== null && (
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-white/[0.04] overflow-hidden flex">
                    <div className="h-full rounded-l-full bg-emerald-400/30" style={{ width: `${yesPct}%` }} />
                    <div className="h-full rounded-r-full bg-red-400/20" style={{ width: `${100 - yesPct}%` }} />
                  </div>
                  <span className="text-xs font-mono text-chrome-600 w-8 text-right">{yesPct}%</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
