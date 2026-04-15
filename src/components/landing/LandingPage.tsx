'use client';

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedGradient } from './AnimatedGradient';

export function LandingPage() {
  const [intro, setIntro] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Intro */}
      <AnimatePresence>
        {intro && (
          <motion.div className="absolute inset-0 z-[100] bg-black flex items-center justify-center" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <motion.h1
              className="font-display font-bold text-chrome select-none"
              style={{ fontSize: 'clamp(5rem, 16vw, 12rem)', letterSpacing: '-0.05em', lineHeight: 1 }}
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: [0, 1, 1, 0], filter: ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(0px)'] }}
              transition={{ duration: 2.2, times: [0, 0.3, 0.7, 1] }}
            >
              fryn
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BG */}
      <AnimatedGradient />
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'url(/images/hero-trading-ai.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08,
        maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 20%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 20%, transparent 75%)',
      }} />

      {/* Main */}
      {!intro && (
        <motion.div className="relative z-10 h-full flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          {/* Nav */}
          <motion.header
            className="flex items-center justify-between px-6 sm:px-10 py-5 flex-shrink-0"
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          >
            <span className="text-xl font-bold text-chrome-100 tracking-tight">fryn</span>
            <motion.a href="/app" className="btn-primary px-6 py-2.5 text-sm" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              Launch Fryn
            </motion.a>
          </motion.header>

          {/* Center */}
          <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
            <motion.div
              className="max-w-3xl text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              {/* Eyebrow */}
              <motion.div className="flex items-center justify-center gap-3 mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <div className="h-px w-8 bg-white/[0.12]" />
                <span className="text-xs font-mono text-chrome-500 uppercase tracking-[0.2em]">An Intelligent Crypto Finance Companion</span>
                <div className="h-px w-8 bg-white/[0.12]" />
              </motion.div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.02] mb-8">
                <span className="text-chrome">Trading,</span><br />
                <span className="text-white"> simplified.</span>
              </h1>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-chrome-500 leading-relaxed mb-10 max-w-xl mx-auto">
                Fryn is your super intelligent crypto companion. Turn your queries into executable actions. Built on Solana.
              </p>

            </motion.div>
          </div>

          {/* Bottom quote */}
          <motion.footer
            className="flex items-center justify-center px-6 pb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="text-center max-w-lg">
              <p className="text-sm text-chrome-600 italic leading-relaxed">
                "Chat. Talk. Do crypto."
              </p>
            </div>
          </motion.footer>
        </motion.div>
      )}
    </div>
  );
}
