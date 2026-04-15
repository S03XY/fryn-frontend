'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

interface TokenData {
  symbol?: string;
  name?: string;
  icon?: string;
  price?: number;
  mcap?: number;
  fdv?: number;
  liquidity?: number;
  volume_24h?: number;
  holders?: number;
  change_5m?: string;
  change_1h?: string;
  change_6h?: string;
  change_24h?: string;
  organic_score?: number;
  organic_label?: string;
  verified?: boolean;
  suspicious?: boolean;
  // Research analysis fields
  sentiment?: string;
  risk_level?: string;
  risk_factors?: string[];
  positive_signals?: string[];
  liquidity_ratio?: string;
  volume_mcap_ratio?: string;
  disclaimer?: string;
}

function fmtUsd(n: number | undefined): string {
  if (!n) return '—';
  if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(0)}K`;
  return `$${n.toFixed(2)}`;
}

function fmtPrice(p: number | undefined): string {
  if (!p) return '—';
  if (p >= 1000) return `$${p.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  if (p >= 1) return `$${p.toFixed(2)}`;
  if (p >= 0.01) return `$${p.toFixed(4)}`;
  return `$${p.toFixed(6)}`;
}

function ChangeTag({ value }: { value?: string }) {
  if (!value) return null;
  const num = parseFloat(value);
  const isUp = num >= 0;
  return (
    <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${isUp ? 'text-emerald-400 bg-emerald-400/8' : 'text-red-400 bg-red-400/8'}`}>
      {value}
    </span>
  );
}

function TokenIcon({ icon, symbol }: { icon?: string; symbol?: string }) {
  const [err, setErr] = useState(false);

  if (!icon || err) {
    return (
      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))' }}
      >
        <span className="text-sm font-bold text-indigo-300">{(symbol || '?')[0]}</span>
      </div>
    );
  }

  return (
    <Image
      src={icon}
      alt={symbol || 'token'}
      width={40}
      height={40}
      className="rounded-full flex-shrink-0"
      onError={() => setErr(true)}
    />
  );
}

export function TokenCard({ action }: { action: TokenData }) {
  const isAnalysis = !!action.sentiment;

  return (
    <div className="rounded-xl overflow-hidden"
      style={{
        background: 'linear-gradient(170deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
      }}
    >
      {/* Header — token identity */}
      <div className="px-4 py-3 flex items-center gap-3"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
      >
        <TokenIcon icon={action.icon} symbol={action.symbol} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-chrome-100">{action.symbol}</span>
            {action.verified && (
              <span className="text-[9px] font-medium text-indigo-400 bg-indigo-400/10 px-1.5 py-0.5 rounded-full uppercase tracking-wide">Verified</span>
            )}
            {action.suspicious && (
              <span className="text-[9px] font-medium text-red-400 bg-red-400/10 px-1.5 py-0.5 rounded-full uppercase tracking-wide">Suspicious</span>
            )}
          </div>
          <span className="text-xs text-chrome-600">{action.name}</span>
        </div>

        <div className="text-right flex-shrink-0">
          <div className="text-sm font-semibold text-chrome-100 font-mono">{fmtPrice(action.price)}</div>
          <ChangeTag value={action.change_24h} />
        </div>
      </div>

      {/* Price changes row */}
      <div className="px-4 py-2.5 flex items-center gap-3"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
      >
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-chrome-600">5m</span>
          <ChangeTag value={action.change_5m} />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-chrome-600">1h</span>
          <ChangeTag value={action.change_1h} />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-chrome-600">6h</span>
          <ChangeTag value={action.change_6h} />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-chrome-600">24h</span>
          <ChangeTag value={action.change_24h} />
        </div>
      </div>

      {/* Market stats grid */}
      <div className="px-4 py-3 grid grid-cols-2 gap-x-6 gap-y-2">
        <Stat label="Market Cap" value={fmtUsd(action.mcap)} />
        <Stat label="24h Volume" value={fmtUsd(action.volume_24h)} />
        <Stat label="Liquidity" value={fmtUsd(action.liquidity)} />
        <Stat label="Holders" value={action.holders ? action.holders.toLocaleString() : '—'} />
        {action.organic_score && (
          <Stat label="Organic Score" value={`${action.organic_score}/100`} accent={action.organic_score >= 70 ? 'green' : action.organic_score >= 40 ? 'yellow' : 'red'} />
        )}
        {action.fdv && <Stat label="FDV" value={fmtUsd(action.fdv)} />}
      </div>

      {/* Analysis section — only for analyze_token results */}
      {isAnalysis && (
        <>
          <div className="px-4 py-2.5 flex items-center gap-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
          >
            <SentimentBadge sentiment={action.sentiment} />
            <RiskBadge risk={action.risk_level} />
            {action.liquidity_ratio && (
              <span className="text-[10px] text-chrome-600 font-mono">Liq: {action.liquidity_ratio}</span>
            )}
            {action.volume_mcap_ratio && (
              <span className="text-[10px] text-chrome-600 font-mono">Vol/MCap: {action.volume_mcap_ratio}</span>
            )}
          </div>

          {/* Signals */}
          {action.positive_signals && action.positive_signals.length > 0 && (
            <div className="px-4 py-2" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
              <div className="flex flex-wrap gap-1.5">
                {action.positive_signals.map((s, i) => (
                  <span key={i} className="text-[10px] text-emerald-400/80 bg-emerald-400/8 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          )}

          {action.risk_factors && action.risk_factors.length > 0 && (
            <div className="px-4 py-2" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
              <div className="flex flex-wrap gap-1.5">
                {action.risk_factors.map((s, i) => (
                  <span key={i} className="text-[10px] text-amber-400/80 bg-amber-400/8 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: 'green' | 'yellow' | 'red' }) {
  const accentColor = accent === 'green' ? 'text-emerald-400' : accent === 'red' ? 'text-red-400' : accent === 'yellow' ? 'text-amber-400' : 'text-chrome-200';
  return (
    <div className="flex justify-between items-center">
      <span className="text-[11px] text-chrome-600">{label}</span>
      <span className={`text-[12px] font-mono ${accentColor}`}>{value}</span>
    </div>
  );
}

function SentimentBadge({ sentiment }: { sentiment?: string }) {
  if (!sentiment) return null;
  const s = sentiment.toLowerCase();
  const color = s.includes('bullish') ? 'text-emerald-400 bg-emerald-400/10' : s.includes('bearish') ? 'text-red-400 bg-red-400/10' : 'text-chrome-400 bg-white/5';
  return <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${color}`}>{sentiment}</span>;
}

function RiskBadge({ risk }: { risk?: string }) {
  if (!risk) return null;
  const r = risk.toLowerCase();
  const color = r.includes('low') ? 'text-emerald-400 bg-emerald-400/10' : r.includes('moderate') ? 'text-amber-400 bg-amber-400/10' : 'text-red-400 bg-red-400/10';
  return <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${color}`}>{risk}</span>;
}
