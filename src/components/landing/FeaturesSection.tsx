'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    icon: '⟳',
    title: 'Natural Language Trading',
    body: 'Tell Fryn exactly what you want in plain language. Complex DeFi strategies executed in one sentence.',
    accent: 'rgba(99,102,241,0.8)',
  },
  {
    icon: '◈',
    title: 'Jupiter-Native Execution',
    body: 'Every trade routed through Jupiter for best price. MEV protection, slippage control, instant settlement.',
    accent: 'rgba(6,182,212,0.8)',
  },
  {
    icon: '◎',
    title: 'Non-Custodial Security',
    body: 'Your keys never leave your wallet. Fryn signs nothing without your explicit approval.',
    accent: 'rgba(192,132,252,0.8)',
  },
  {
    icon: '⬡',
    title: 'Automated Strategies',
    body: 'DCA, limit orders, recurring buys. Set it and let the agent execute while you sleep.',
    accent: 'rgba(167,139,250,0.8)',
  },
  {
    icon: '⊕',
    title: 'Portfolio Intelligence',
    body: 'Real-time tracking across all your DeFi positions. Lending, staking, LP — all in one view.',
    accent: 'rgba(52,211,153,0.8)',
  },
  {
    icon: '◉',
    title: 'Earn Yield',
    body: 'Deposit idle assets into Jupiter Lend and earn up to 12% APY with one-line commands.',
    accent: 'rgba(251,191,36,0.8)',
  },
];

export function FeaturesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="features" ref={ref} className="py-40 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <span className="pill">Capabilities</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="display-title text-center text-white mb-4"
        >
          One partner. Every move.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-center text-white/40 text-lg mb-20 max-w-lg mx-auto font-light"
          style={{ letterSpacing: '-0.01em' }}
        >
          Fryn handles everything — trading, saving, earning, and staying informed. All through conversation.
        </motion.p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/06 rounded-3xl overflow-hidden border border-white/06">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative p-8 bg-black hover:bg-white/03 transition-colors duration-300"
            >
              {/* Accent glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 30% 30%, ${f.accent.replace('0.8', '0.06')}, transparent 60%)` }}
              />
              <div
                className="text-2xl mb-5 font-mono"
                style={{ color: f.accent }}
              >
                {f.icon}
              </div>
              <h3 className="text-base font-semibold text-white mb-2 tracking-tight">{f.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed font-light">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
