'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const stats = [
  { label: 'Total Volume', value: '$2.4B+', emphasis: true },
  { label: 'Transactions', value: '1.2M+' },
  { label: 'Tokens Supported', value: '500+' },
  { label: 'Avg Settlement', value: '400ms' },
  { label: 'Tx Fee', value: '<$0.01' },
];

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const containerOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  const containerY = useTransform(scrollYProgress, [0, 0.25], [50, 0]);

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-5xl mx-auto"
      style={{ opacity: containerOpacity, y: containerY }}
    >
      <div
        className="grid grid-cols-2 sm:grid-cols-5 gap-px rounded-xl overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {stats.map((stat, i) => (
          <StatCell key={stat.label} stat={stat} index={i} scrollYProgress={scrollYProgress} />
        ))}
      </div>
    </motion.div>
  );
}

function StatCell({
  stat,
  index,
  scrollYProgress,
}: {
  stat: { label: string; value: string; emphasis?: boolean };
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const delay = index * 0.03;
  const opacity = useTransform(
    scrollYProgress,
    [0.05 + delay, 0.2 + delay, 0.8, 1],
    [0, 1, 1, 0.3]
  );
  const y = useTransform(scrollYProgress, [0.05 + delay, 0.2 + delay], [25, 0]);

  return (
    <motion.div
      className="px-6 py-5 text-center"
      style={{ background: '#080809', opacity, y }}
    >
      <div
        className={`text-xl sm:text-2xl font-bold stat-value tracking-tight mb-1 ${
          stat.emphasis ? 'text-white' : 'text-chrome-200'
        }`}
      >
        {stat.value}
      </div>
      <div className="text-xs text-chrome-600 uppercase tracking-wider font-medium">
        {stat.label}
      </div>
    </motion.div>
  );
}
