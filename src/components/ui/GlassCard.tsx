'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
  level?: 1 | 2 | 3;
}

export function GlassCard({ children, className, hover = true, delay = 0, level = 1 }: GlassCardProps) {
  const levelClass = { 1: 'glass-1', 2: 'glass-2', 3: 'glass-3' }[level];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={hover ? { y: -3, transition: { duration: 0.2 } } : undefined}
      className={cn('rounded-3xl p-6', levelClass, className)}
    >
      {children}
    </motion.div>
  );
}
