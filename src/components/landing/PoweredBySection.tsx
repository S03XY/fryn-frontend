'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export function PoweredBySection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const jupiterApis = [
    'Swap V2', 'Price V3', 'Tokens V2', 'Recurring (DCA)',
    'Trigger Orders', 'Portfolio', 'Lend/Earn', 'Prediction',
    'Perps', 'Send', 'Studio', 'Lock',
  ];

  return (
    <section id="built-on" ref={ref} className="py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex justify-center mb-6"
        >
          <span className="pill">Infrastructure</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="display-title text-center text-white mb-16"
        >
          Built on the best.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {/* Solana Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card-float p-10 relative overflow-hidden"
            style={{ borderRadius: 28 }}
          >
            <div className="absolute top-0 right-0 w-80 h-80"
              style={{ background: 'radial-gradient(ellipse at 100% 0%, rgba(20,241,149,0.08) 0%, transparent 60%)' }} />
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl"
                  style={{ background: 'linear-gradient(135deg, #9945FF, #14F195)' }}>
                  S
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Solana</h3>
                  <p className="text-xs text-white/35 mt-0.5">Layer 1 blockchain</p>
                </div>
              </div>
              <div className="space-y-3">
                {[['400ms', 'Block time'], ['$0.000025', 'Avg transaction fee'], ['65,000', 'TPS throughput']].map(([v, l]) => (
                  <div key={l} className="flex items-center justify-between py-2.5 border-b border-white/05">
                    <span className="text-sm text-white/40">{l}</span>
                    <span className="text-sm font-semibold text-white/90">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Jupiter Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-float p-10 relative overflow-hidden"
            style={{ borderRadius: 28 }}
          >
            <div className="absolute top-0 right-0 w-80 h-80"
              style={{ background: 'radial-gradient(ellipse at 100% 0%, rgba(0,209,140,0.08) 0%, transparent 60%)' }} />
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl"
                  style={{ background: 'linear-gradient(135deg, #00D18C, #1FC7D4)' }}>
                  J
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Jupiter Exchange</h3>
                  <p className="text-xs text-white/35 mt-0.5">Solana DeFi infrastructure</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {jupiterApis.map((api) => (
                  <span key={api}
                    className="text-xs px-2.5 py-1 rounded-lg font-medium"
                    style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    {api}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tech stack row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="card p-6 text-center"
        >
          <p className="text-xs text-white/30 uppercase tracking-widest mb-5 font-medium">Tech Stack</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {['Next.js 15', 'NestJS', 'FastAPI', 'LangGraph', 'Claude AI', 'GPT-4o', 'TypeScript', 'Python', 'PostgreSQL', 'Redis', 'NATS', 'Anchor'].map((t) => (
              <span key={t}
                className="text-xs px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(167,139,250,0.08)', color: 'rgba(167,139,250,0.7)', border: '1px solid rgba(167,139,250,0.15)' }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
