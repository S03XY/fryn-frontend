'use client';

import { motion } from 'framer-motion';

export function AIThinking() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      className="flex gap-3"
    >
      {/* Thinking bubble */}
      <div className="flex-1 min-w-0">
        <span className="text-[12px] font-bold text-chrome-400 mb-1.5 block" style={{ letterSpacing: '-0.03em' }}>fryn</span>

        <div className="rounded-2xl rounded-tl-md px-4 py-3.5 inline-flex items-center gap-3"
          style={{
            background: 'linear-gradient(170deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Animated dots */}
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                animate={{
                  opacity: [0.2, 0.8, 0.2],
                  scale: [0.85, 1.15, 0.85],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          <motion.span
            className="text-[13px] font-mono text-chrome-500"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            thinking...
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
