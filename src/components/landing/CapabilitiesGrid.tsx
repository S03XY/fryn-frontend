'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const capabilities = [
  {
    title: 'Instant Swap',
    desc: 'Best price across 20+ DEXs in one sentence. Optimal route found automatically.',
    command: 'swap 100 USDC to SOL',
    result: '0.76 SOL · Raydium · 400ms',
    stat: '<1s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 16l-4-4m0 0l4-4m-4 4h18" /><path d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    ),
  },
  {
    title: 'Auto DCA',
    desc: 'Recurring buys on autopilot. Set it once, Fryn executes on-chain.',
    command: 'DCA $10 into SOL every day',
    result: '30 buys · $300 total · active',
    stat: 'Set & forget',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: 'Limit Orders',
    desc: 'Name your price and walk away. Vault-secured, auto-triggers.',
    command: 'buy SOL if it drops to $120',
    result: '$500 order · watching · -8.7%',
    stat: 'Vault-secured',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    title: 'Live Portfolio',
    desc: 'Every token, every position, every strategy — one question.',
    command: 'show my portfolio',
    result: '$4,847 · 4 tokens · 2 DCA active',
    stat: 'Real-time',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    title: 'Earn Yield',
    desc: 'Put idle tokens to work. Deposit in seconds, withdraw anytime.',
    command: 'earn yield on my USDC',
    result: '8.5% APY · $45M TVL · non-custodial',
    stat: 'Up to 12% APY',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    title: 'Market Intel',
    desc: 'Price checks, token research, trend data — before you trade.',
    command: "what's the price of JUP?",
    result: '$0.85 · +5.1% 24h · verified',
    stat: '500+ tokens',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
];

export function CapabilitiesGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.3], [40, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  return (
    <div ref={sectionRef} className="w-full max-w-6xl mx-auto">
      {/* Section Header — asymmetric left-aligned with counter */}
      <motion.div
        className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        style={{ y: headingY, opacity: headingOpacity }}
      >
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-chrome-600" />
            <span className="text-xs font-mono text-chrome-600 uppercase tracking-widest">Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-chrome tracking-tight leading-[1.1]">
            You say it.<br />
            <span className="text-white">Fryn executes it.</span>
          </h2>
        </div>
        <p className="text-sm text-chrome-600 max-w-sm leading-relaxed sm:text-right">
          Every DeFi action on Solana — from swaps to yield farming — reduced to a single command.
        </p>
      </motion.div>

      {/* Bento-style grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {capabilities.map((cap, i) => (
          <motion.div
            key={cap.title}
            className={`metal-card group relative overflow-hidden ${i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -3, transition: { duration: 0.3 } }}
          >
            <div className="p-6 relative z-10">
              {/* Top row: icon + stat */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-chrome-500 group-hover:text-chrome-300 group-hover:border-white/[0.10] transition-all duration-300">
                  {cap.icon}
                </div>
                <span className="text-xs font-mono text-chrome-700 bg-white/[0.02] px-2.5 py-1 rounded-md border border-white/[0.04]">
                  {cap.stat}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-chrome-200 group-hover:text-white transition-colors mb-2">
                {cap.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-chrome-600 leading-relaxed mb-5">
                {cap.desc}
              </p>

              {/* Terminal block — the differentiator */}
              <div className="rounded-lg overflow-hidden border border-white/[0.04] group-hover:border-white/[0.08] transition-colors duration-300">
                {/* Terminal header */}
                <div className="flex items-center gap-1.5 px-3 py-2 bg-white/[0.02] border-b border-white/[0.04]">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/[0.08]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/[0.08]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/[0.08]" />
                </div>

                {/* Command */}
                <div className="px-3 py-2.5 bg-white/[0.01]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-chrome-700">{'>'}</span>
                    <span className="text-xs font-mono text-chrome-500 group-hover:text-chrome-400 transition-colors">{cap.command}</span>
                    <span
                      className="w-px h-3.5 bg-chrome-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ animation: 'cursorBlink 1s infinite' }}
                    />
                  </div>
                </div>

                {/* Result */}
                <div className="px-3 py-2 bg-white/[0.015] border-t border-white/[0.03]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-emerald-400/50">{'✓'}</span>
                    <span className="text-xs font-mono text-chrome-600">{cap.result}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle corner glow on hover */}
            <div
              className="absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle at top right, rgba(255,255,255,0.03) 0%, transparent 70%)',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Bottom summary line */}
      <motion.div
        className="mt-10 flex items-center justify-center gap-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <div className="h-px flex-1 max-w-20 bg-gradient-to-r from-transparent to-white/[0.06]" />
        <span className="text-xs font-mono text-chrome-700">1 conversation · 0 forms</span>
        <div className="h-px flex-1 max-w-20 bg-gradient-to-l from-transparent to-white/[0.06]" />
      </motion.div>
    </div>
  );
}
