'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const PILLARS = [
  {
    number: '01',
    title: 'AI that understands DeFi',
    desc: 'Fryn parses your intent, picks the right tool, and builds the transaction — all from one sentence.',
    metric: '18',
    metricLabel: 'Agent tools',
  },
  {
    number: '02',
    title: 'Context-aware trading',
    desc: 'Fryn remembers your conversation. Ask a follow-up, refine a strategy, chain actions naturally.',
    metric: 'Stateful',
    metricLabel: 'Conversation memory',
  },
  {
    number: '03',
    title: 'Simulation first',
    desc: 'Every new strategy runs in simulation mode. See exact outcomes before committing real funds.',
    metric: 'Zero risk',
    metricLabel: 'Test before you trade',
  },
];

const TRUST_POINTS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    title: 'Non-custodial',
    desc: 'Your private keys never leave your wallet. Fryn can read, suggest, and prepare — but only you can sign.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'You sign everything',
    desc: 'Every swap, every DCA, every deposit requires your explicit approval. Nothing happens behind your back.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Fully on-chain',
    desc: 'Every transaction is verifiable on Solana. Open, transparent, permanent. No off-chain magic.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
    title: 'Open source',
    desc: 'The entire stack is open. Inspect the code, verify the logic, run it yourself.',
  },
];

export function InfraSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const headingOpacity = useTransform(scrollYProgress, [0, 0.12, 0.85, 1], [0, 1, 1, 0]);
  const headingY = useTransform(scrollYProgress, [0, 0.12], [40, 0]);

  const pillarsOpacity = useTransform(scrollYProgress, [0.08, 0.22, 0.85, 1], [0, 1, 1, 0]);
  const pillarsY = useTransform(scrollYProgress, [0.08, 0.22], [30, 0]);

  const trustOpacity = useTransform(scrollYProgress, [0.2, 0.35, 0.85, 1], [0, 1, 1, 0]);
  const trustY = useTransform(scrollYProgress, [0.2, 0.35], [30, 0]);

  return (
    <div ref={ref} className="w-full max-w-6xl mx-auto">
      {/* Header — asymmetric like capabilities */}
      <motion.div
        className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        style={{ y: headingY, opacity: headingOpacity }}
      >
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-chrome-600" />
            <span className="text-xs font-mono text-chrome-600 uppercase tracking-widest">Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-chrome tracking-tight leading-[1.1]">
            Built for speed.<br />
            <span className="text-white">Secured by design.</span>
          </h2>
        </div>
        <p className="text-sm text-chrome-600 max-w-sm leading-relaxed sm:text-right">
          The fastest chain. The deepest liquidity. And you hold the keys the entire time.
        </p>
      </motion.div>

      {/* ── THREE PILLARS — horizontal metric cards ── */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3"
        style={{ y: pillarsY, opacity: pillarsOpacity }}
      >
        {PILLARS.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            className="metal-card group relative overflow-hidden"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -3, transition: { duration: 0.3 } }}
          >
            <div className="p-6">
              {/* Large metric */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-white stat-value tracking-tight">
                    {pillar.metric}
                  </div>
                  <div className="text-xs text-chrome-600 font-mono mt-1">{pillar.metricLabel}</div>
                </div>
                <span className="text-xs font-mono text-chrome-800">{pillar.number}</span>
              </div>

              {/* Title + desc */}
              <h3 className="text-sm font-semibold text-chrome-200 group-hover:text-white transition-colors mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs text-chrome-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>

            {/* Bottom accent line */}
            <div className="h-px bg-gradient-to-r from-white/[0.06] via-white/[0.02] to-transparent" />
          </motion.div>
        ))}
      </motion.div>

      {/* ── TRUST ROW — 4 horizontal items ── */}
      <motion.div
        className="metal-card overflow-hidden"
        style={{ y: trustY, opacity: trustOpacity }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.04]">
          {TRUST_POINTS.map((item, i) => (
            <motion.div
              key={item.title}
              className="p-5 group hover:bg-white/[0.015] transition-colors duration-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.06 }}
            >
              <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-chrome-600 group-hover:text-chrome-400 group-hover:border-white/[0.10] transition-all duration-300 mb-4">
                {item.icon}
              </div>
              <h3 className="text-sm font-semibold text-chrome-300 group-hover:text-white transition-colors mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs text-chrome-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
