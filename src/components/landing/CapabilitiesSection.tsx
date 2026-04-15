'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { JUPITER_CAPABILITIES } from '@/lib/constants';

export function CapabilitiesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="capabilities" ref={ref} className="py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex justify-center mb-6"
        >
          <span className="pill">Powered by Jupiter</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="display-title text-center mb-4"
        >
          <span className="text-gradient">Jupiter APIs.</span>
          <br />
          <span className="text-white/80">All of them.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }}
          className="text-center text-white/40 text-lg mb-20 max-w-md mx-auto font-light"
        >
          Fryn natively integrates every Jupiter product to manage your crypto finances end-to-end.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {JUPITER_CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group card p-5 cursor-default"
            >
              <div
                className="w-9 h-9 rounded-xl mb-4 flex items-center justify-center text-sm font-bold"
                style={{ background: `linear-gradient(135deg, ${cap.color.replace('from-', '').replace(' to-', ', ')})` }}
              >
                <span className="text-white opacity-90">{cap.name[0]}</span>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1">{cap.name}</h3>
              <p className="text-xs text-white/35 leading-relaxed mb-3">{cap.description}</p>
              <div
                className="text-xs italic font-light px-3 py-1.5 rounded-lg"
                style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.30)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                &ldquo;{cap.example}&rdquo;
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
