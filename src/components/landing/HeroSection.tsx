'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

const word1 = 'Your'.split('');
const word2 = 'Personal'.split('');
const word3 = 'Crypto'.split('');
const word4 = 'Finance Partner'.split('');

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const stagger = 0.025;

  return (
    <section ref={ref} className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden">
      {/* Deep space background */}
      <div className="absolute inset-0 bg-black">
        {/* Primary aurora orb */}
        <motion.div
          className="orb"
          animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '70vw', height: '70vw',
            maxWidth: 900, maxHeight: 900,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -55%)',
            background: 'radial-gradient(ellipse, rgba(99,102,241,0.22) 0%, rgba(139,92,246,0.12) 40%, transparent 70%)',
          }}
        />
        {/* Secondary orb — teal */}
        <motion.div
          className="orb"
          animate={{ scale: [1, 1.15, 0.95, 1], opacity: [0.20, 0.35, 0.20] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            width: '50vw', height: '50vw',
            maxWidth: 600, maxHeight: 600,
            bottom: '10%', right: '-5%',
            background: 'radial-gradient(ellipse, rgba(6,182,212,0.18) 0%, transparent 65%)',
          }}
        />
        {/* Tertiary orb — violet */}
        <motion.div
          className="orb"
          animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.15, 0.30, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          style={{
            width: '40vw', height: '40vw',
            maxWidth: 500, maxHeight: 500,
            top: '20%', left: '-5%',
            background: 'radial-gradient(ellipse, rgba(192,132,252,0.15) 0%, transparent 65%)',
          }}
        />
        {/* Micro star field */}
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 1.5 + 0.5,
              height: Math.random() * 1.5 + 0.5,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.4 + 0.1,
            }}
            animate={{ opacity: [null, 0.1, 0.5, 0.1] }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center text-center px-6 pt-24"
      >
        {/* Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="pill mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-violet animate-pulse" />
          Built on Solana · Powered by Jupiter Exchange
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-4"
        >
          <span
            className="text-gradient font-extrabold block"
            style={{
              fontSize: 'clamp(5rem, 18vw, 14rem)',
              lineHeight: 0.88,
              letterSpacing: '-0.05em',
            }}
          >
            Fryn
          </span>
        </motion.div>

        {/* Subtitle — character stagger */}
        <div className="mb-8 overflow-hidden">
          <motion.div
            className="flex flex-wrap justify-center gap-x-[0.35em] gap-y-1"
            style={{ fontSize: 'clamp(1.2rem, 3.5vw, 2.4rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.1 }}
          >
            {[...word1, ' ', ...word2, ' ', ...word3, ' ', ...word4].map((char, i) =>
              char === ' ' ? (
                <span key={i} style={{ width: '0.25em' }} />
              ) : (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * stagger, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-white/70 inline-block"
                >
                  {char}
                </motion.span>
              )
            )}
          </motion.div>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-white/40 max-w-lg mx-auto mb-10 text-base md:text-lg leading-relaxed font-light"
          style={{ letterSpacing: '-0.01em' }}
        >
          Trade, save, earn yield, and manage your portfolio — just by talking. Fryn handles the complexity so you don't have to.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <Link href="/app">
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              Meet Fryn
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </Link>
          <a href="#features">
            <motion.button
              className="btn-secondary"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
            >
              See Capabilities
            </motion.button>
          </a>
        </motion.div>

        {/* Metrics strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-20 flex items-center gap-10 divide-x divide-white/08"
        >
          {[
            { val: '18+', label: 'Jupiter Tools' },
            { val: 'Sub-$0.01', label: 'Tx Fees' },
            { val: '400ms', label: 'Block Time' },
          ].map((m, i) => (
            <div key={i} className={`text-center ${i > 0 ? 'pl-10' : ''}`}>
              <div className="text-xl font-bold tracking-tight text-white/90">{m.val}</div>
              <div className="text-xs text-white/30 mt-0.5 uppercase tracking-widest">{m.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-hint"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="text-white/20 text-2xs uppercase tracking-widest font-medium">Scroll</div>
          <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
