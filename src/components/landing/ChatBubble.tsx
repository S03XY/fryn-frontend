'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ChatBubbleProps {
  type: 'user' | 'agent';
  children: ReactNode;
  delay?: number;
}

export function ChatBubble({ type, children, delay = 0 }: ChatBubbleProps) {
  if (type === 'user') {
    return (
      <motion.div
        className="flex justify-end"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-[85%] px-4 py-2.5 rounded-xl rounded-br-sm bg-surface-3 border border-border-default">
          <span className="text-sm text-chrome-200 font-mono">{children}</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex justify-start"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="max-w-[85%] flex gap-2.5">
        <div className="flex-shrink-0 mt-0.5">
          <span className="text-[10px] font-bold text-chrome-400" style={{ letterSpacing: '-0.03em' }}>fryn</span>
        </div>
        <div>
          <span className="text-sm text-chrome-400 leading-relaxed">{children}</span>
        </div>
      </div>
    </motion.div>
  );
}

interface CardBubbleProps {
  children: ReactNode;
  delay?: number;
}

export function CardBubble({ children, delay = 0 }: CardBubbleProps) {
  return (
    <motion.div
      className="flex justify-start pl-[30px]"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}
