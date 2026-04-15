'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Sticky hero that occupies 250vh of scroll space.
 * As the user scrolls:
 *  0-30%: "fryn" large → scales down + moves up
 *  20-50%: Headline + description fade in
 *  40-70%: Product preview rises from below
 *  60-80%: CTAs appear
 *  80-100%: Everything settles, slight fade for transition
 */
export function StickyHero({
  connected,
  onConnect,
}: {
  connected: boolean;
  onConnect: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // ── FRYN TITLE ──
  const titleScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.35]);
  const titleY = useTransform(scrollYProgress, [0, 0.25], ['0vh', '-38vh']);
  const titleOpacity = useTransform(scrollYProgress, [0.18, 0.3], [1, 0]);

  // ── HEADLINE ──
  const headlineOpacity = useTransform(scrollYProgress, [0.15, 0.3, 0.75, 0.9], [0, 1, 1, 0]);
  const headlineY = useTransform(scrollYProgress, [0.15, 0.3], [60, 0]);

  // ── DESCRIPTION ──
  const descOpacity = useTransform(scrollYProgress, [0.22, 0.35, 0.75, 0.9], [0, 1, 1, 0]);
  const descY = useTransform(scrollYProgress, [0.22, 0.35], [40, 0]);

  // ── CTAs ──
  const ctaOpacity = useTransform(scrollYProgress, [0.3, 0.42, 0.75, 0.9], [0, 1, 1, 0]);
  const ctaY = useTransform(scrollYProgress, [0.3, 0.42], [30, 0]);

  // ── PRODUCT PREVIEW ──
  const previewOpacity = useTransform(scrollYProgress, [0.35, 0.5, 0.8, 0.95], [0, 1, 1, 0.6]);
  const previewY = useTransform(scrollYProgress, [0.35, 0.55], [120, 0]);
  const previewScale = useTransform(scrollYProgress, [0.35, 0.55, 0.85, 1], [0.9, 1, 1, 0.96]);
  const previewRotateX = useTransform(scrollYProgress, [0.35, 0.55], [8, 0]);

  return (
    <div ref={containerRef} style={{ height: '250vh' }} className="relative">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        {/* Large "fryn" title */}
        <motion.h1
          className="absolute font-display font-bold text-chrome select-none pointer-events-none"
          style={{
            fontSize: 'clamp(5rem, 18vw, 14rem)',
            letterSpacing: '-0.05em',
            lineHeight: 1,
            scale: titleScale,
            y: titleY,
            opacity: titleOpacity,
          }}
        >
          fryn
        </motion.h1>

        {/* Headline */}
        <motion.div
          className="absolute text-center max-w-3xl"
          style={{ opacity: headlineOpacity, y: headlineY }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-chrome tracking-tight leading-[1.05] mb-5">
            The DEX you<br />
            <span className="text-white">talk to.</span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          className="absolute text-sm sm:text-base text-chrome-500 max-w-lg text-center leading-relaxed"
          style={{
            opacity: descOpacity,
            y: descY,
            top: '58%',
          }}
        >
          Swap, DCA, limit orders, portfolio, yield — all executed through natural language.
          Powered by Jupiter. Settled on Solana.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="absolute flex flex-col sm:flex-row items-center gap-3"
          style={{
            opacity: ctaOpacity,
            y: ctaY,
            top: '68%',
          }}
        >
          {connected ? (
            <a href="/app" className="btn-primary px-6 py-3 text-sm">
              Get Started
            </a>
          ) : (
            <button
              onClick={onConnect}
              className="btn-primary px-6 py-3 text-sm cursor-pointer"
            >
              Connect Wallet & Trade
            </button>
          )}
          <a href="#capabilities" className="btn-secondary px-6 py-3 text-sm">
            See Capabilities
          </a>
        </motion.div>

        {/* Product Preview */}
        <motion.div
          className="absolute w-full max-w-[640px] px-4"
          style={{
            opacity: previewOpacity,
            y: previewY,
            scale: previewScale,
            rotateX: previewRotateX,
            perspective: 1200,
            top: '15%',
          }}
        >
          <ProductPreviewInline />
        </motion.div>

        {/* Subtle grid bg */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.015]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>
    </div>
  );
}

/** Inline product preview — avoids a separate file import cycle */
function ProductPreviewInline() {
  return (
    <div
      className="rounded-2xl p-px"
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.06) 100%)',
      }}
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #0c0c0e 0%, #080809 100%)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.03) inset',
        }}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.04]">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-white/[0.06] border border-white/[0.08]" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/[0.06] border border-white/[0.08]" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/[0.06] border border-white/[0.08]" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/50" />
            <span className="text-xs font-mono text-white/20">fryn terminal</span>
          </div>
          <div className="w-16" />
        </div>

        <div className="p-5 space-y-4">
          {/* User message */}
          <div className="flex justify-end">
            <div className="px-4 py-2.5 rounded-xl rounded-br-sm bg-white/[0.06] border border-white/[0.08]">
              <span className="text-sm text-white/70 font-mono">swap 100 USDC to SOL</span>
            </div>
          </div>

          {/* Agent swap card */}
          <div className="flex gap-2.5">
            <span className="text-[11px] font-bold text-white/30 flex-shrink-0 mt-0.5" style={{ letterSpacing: '-0.03em' }}>fryn</span>
            <div className="flex-1 space-y-3">
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background: 'linear-gradient(165deg, #111113 0%, #0a0a0b 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  boxShadow: '0 1px 0 rgba(255,255,255,0.03) inset',
                }}
              >
                <div className="px-4 py-3 flex items-center justify-between border-b border-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <span className="text-xs font-medium tracking-widest uppercase text-white/30">Swap</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/50" />
                    <span className="text-xs font-mono text-white/25">confirmed</span>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                      <span className="text-xs font-semibold text-white/40">$</span>
                    </div>
                    <div>
                      <div className="text-base font-semibold text-white/80 stat-value">100</div>
                      <div className="text-xs text-white/25 font-mono">USDC</div>
                    </div>
                  </div>
                  <svg width="20" height="14" viewBox="0 0 20 14" className="text-white/10 flex-shrink-0">
                    <path d="M0 7h18m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                      <span className="text-xs font-semibold text-white/40">◎</span>
                    </div>
                    <div>
                      <div className="text-base font-semibold text-white/80 stat-value">0.76</div>
                      <div className="text-xs text-white/25 font-mono">SOL</div>
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs text-white/25">Rate</div>
                    <div className="text-xs font-mono text-white/40">$131.42</div>
                  </div>
                </div>
              </div>
              <span className="text-sm text-white/40">Done. Best route across 20+ DEXs. Settled in 400ms.</span>
            </div>
          </div>

          {/* Input preview */}
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
            <span className="text-sm text-white/15 font-mono">What do you want to trade next?</span>
            <motion.div
              className="w-px h-4 bg-white/30"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
