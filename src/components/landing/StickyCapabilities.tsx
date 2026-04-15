'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const capabilities = [
  {
    title: 'Instant Swap',
    desc: 'Exchange any token pair across 20+ liquidity sources with sub-second settlement.',
    command: 'swap 100 USDC to SOL',
    stat: '20+ DEXs',
  },
  {
    title: 'Dollar-Cost Average',
    desc: 'Automated recurring buys. Set amount, frequency, and duration — runs fully on-chain.',
    command: 'DCA $10 into SOL every day',
    stat: 'Automated',
  },
  {
    title: 'Limit Orders',
    desc: 'Vault-secured price targets that execute automatically when market conditions are met.',
    command: 'buy SOL if it drops to $120',
    stat: 'Vault-secured',
  },
  {
    title: 'Portfolio Tracking',
    desc: 'Real-time positions, active strategies, and P&L across your entire Solana portfolio.',
    command: 'show my portfolio',
    stat: 'Real-time',
  },
  {
    title: 'Earn Yield',
    desc: 'Non-custodial lending pools with competitive APY. Deposit and withdraw at any time.',
    command: 'earn yield on my USDC',
    stat: 'Non-custodial',
  },
];

/**
 * Pinned section: 500vh tall container.
 * The viewport stays pinned. As user scrolls, each capability
 * fades in → holds → fades out, one at a time.
 */
export function StickyCapabilities() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Title transforms
  const titleOpacity = useTransform(scrollYProgress, [0, 0.06, 0.9, 1], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.06], [30, 0]);

  // Counter: which capability is active (0-4)
  const activeIndex = useTransform(scrollYProgress, [0.08, 0.95], [0, capabilities.length - 0.01]);

  return (
    <div
      ref={containerRef}
      id="capabilities"
      style={{ height: `${capabilities.length * 100 + 80}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="w-full max-w-5xl mx-auto px-6 sm:px-10">
          {/* Section title - left aligned */}
          <motion.div className="mb-4" style={{ opacity: titleOpacity, y: titleY }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-chrome tracking-tight">
              Everything you need.
            </h2>
            <p className="text-sm sm:text-base text-chrome-600 mt-2">
              One command. No forms. No complexity.
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="mb-10 h-px bg-white/[0.04] relative overflow-hidden rounded-full">
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-chrome-600 to-chrome-400 rounded-full"
              style={{
                width: useTransform(scrollYProgress, [0.08, 0.95], ['0%', '100%']),
              }}
            />
          </div>

          {/* Two-column layout: left = text, right = command preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center min-h-[400px]">
            {/* Left: capability text */}
            <div className="relative h-[220px]">
              {capabilities.map((cap, i) => (
                <CapabilityText
                  key={cap.title}
                  index={i}
                  activeIndex={activeIndex}
                  title={cap.title}
                  desc={cap.desc}
                  stat={cap.stat}
                />
              ))}
            </div>

            {/* Right: command preview */}
            <div className="relative h-[220px]">
              {capabilities.map((cap, i) => (
                <CapabilityPreview
                  key={cap.title}
                  index={i}
                  activeIndex={activeIndex}
                  command={cap.command}
                />
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex gap-2 mt-10">
            {capabilities.map((_, i) => (
              <CapabilityDot key={i} index={i} activeIndex={activeIndex} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CapabilityText({
  index,
  activeIndex,
  title,
  desc,
  stat,
}: {
  index: number;
  activeIndex: MotionValue<number>;
  title: string;
  desc: string;
  stat: string;
}) {
  const opacity = useTransform(activeIndex, (v) => {
    const dist = Math.abs(v - index);
    return dist < 0.5 ? 1 : Math.max(0, 1 - (dist - 0.3) * 3);
  });
  const y = useTransform(activeIndex, (v) => {
    const diff = v - index;
    if (diff < -0.5) return 40;
    if (diff > 0.5) return -40;
    return 0;
  });

  return (
    <motion.div className="absolute inset-0 flex flex-col justify-center" style={{ opacity, y }}>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-mono text-chrome-600 bg-white/[0.03] px-2.5 py-1 rounded-md border border-white/[0.04]">
          {stat}
        </span>
        <span className="text-xs font-mono text-chrome-700">0{index + 1}</span>
      </div>
      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-chrome-500 leading-relaxed max-w-md">
        {desc}
      </p>
    </motion.div>
  );
}

function CapabilityPreview({
  index,
  activeIndex,
  command,
}: {
  index: number;
  activeIndex: MotionValue<number>;
  command: string;
}) {
  const opacity = useTransform(activeIndex, (v) => {
    const dist = Math.abs(v - index);
    return dist < 0.5 ? 1 : Math.max(0, 1 - (dist - 0.3) * 3);
  });
  const y = useTransform(activeIndex, (v) => {
    const diff = v - index;
    if (diff < -0.5) return 50;
    if (diff > 0.5) return -50;
    return 0;
  });
  const scale = useTransform(activeIndex, (v) => {
    const dist = Math.abs(v - index);
    return dist < 0.5 ? 1 : 0.92;
  });

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ opacity, y, scale }}
    >
      <div className="w-full metal-card-raised p-5">
        {/* Terminal header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-white/[0.06] border border-white/[0.08]" />
          <div className="w-2 h-2 rounded-full bg-white/[0.06] border border-white/[0.08]" />
          <div className="w-2 h-2 rounded-full bg-white/[0.06] border border-white/[0.08]" />
          <span className="text-xs font-mono text-white/15 ml-2">fryn</span>
        </div>

        {/* Command */}
        <div className="rounded-lg bg-black/40 border border-white/[0.04] px-4 py-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-chrome-600">{'>'}</span>
            <span className="text-sm font-mono text-chrome-300">{command}</span>
          </div>
        </div>

        {/* Simulated response */}
        <div className="flex items-center gap-2 px-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/50" />
          <span className="text-xs text-chrome-500">Executed · 400ms settlement</span>
        </div>
      </div>
    </motion.div>
  );
}

function CapabilityDot({
  index,
  activeIndex,
}: {
  index: number;
  activeIndex: MotionValue<number>;
}) {
  const isActive = useTransform(activeIndex, (v) => Math.abs(v - index) < 0.5);
  const bg = useTransform(isActive, (active) =>
    active ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.08)'
  );
  const scale = useTransform(isActive, (active) => (active ? 1 : 0.75));
  const width = useTransform(isActive, (active) => (active ? 24 : 8));

  return (
    <motion.div
      className="h-2 rounded-full"
      style={{ background: bg, scale, width }}
      transition={{ duration: 0.3 }}
    />
  );
}
