'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeroPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.97]);
  const rotateX = useTransform(scrollYProgress, [0, 0.4, 1], [4, 0, -2]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.5, 1, 1, 0.6]);

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-[640px] mx-auto"
      style={{ y, scale, rotateX, opacity, perspective: 1200 }}
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Outer metallic frame */}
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

          {/* Chat content */}
          <div className="p-5 space-y-4">
            {/* User message */}
            <div className="flex justify-end">
              <div className="px-4 py-2.5 rounded-xl rounded-br-sm bg-white/[0.06] border border-white/[0.08]">
                <span className="text-sm text-white/70 font-mono">swap 100 USDC to SOL</span>
              </div>
            </div>

            {/* Agent response - swap card */}
            <div className="flex gap-2.5">
              <span className="text-[11px] font-bold text-white/30 flex-shrink-0 mt-0.5" style={{ letterSpacing: '-0.03em' }}>fryn</span>
              <div className="flex-1 space-y-3">
                {/* Mini swap card */}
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

                {/* Agent text */}
                <span className="text-sm text-white/40">Routed through Raydium. Settled in 400ms. Fee: $0.002.</span>
              </div>
            </div>

            {/* Blinking cursor / input preview */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <span className="text-sm text-white/15 font-mono">DCA $20 into SOL every morning...</span>
              <motion.div
                className="w-px h-4 bg-white/30"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Ambient reflection below */}
      <div
        className="mt-[-1px] mx-auto h-32 pointer-events-none"
        style={{
          width: '80%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 100%)',
          maskImage: 'linear-gradient(180deg, white 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, white 0%, transparent 100%)',
          filter: 'blur(20px)',
          opacity: 0.5,
        }}
      />

      {/* Glow behind the frame */}
      <div
        className="absolute inset-0 -z-10 blur-[80px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, transparent 60%)',
          transform: 'translateY(20%) scaleX(1.2)',
        }}
      />
    </motion.div>
  );
}
