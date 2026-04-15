'use client';

import { motion } from 'framer-motion';
import { ChatMessage as MsgType } from '@/store/slices/chatSlice';
import ReactMarkdown from 'react-markdown';
import { SwapCard } from './SwapCard';
import { PredictionCard } from './PredictionCard';
import { ChartCard } from './ChartCard';
import { TokenCard } from './TokenCard';

interface Props { message: MsgType }

export function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user';

  if (message.isLoading) return null;

  // ── USER MESSAGE ──
  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex justify-end"
      >
        <div className="max-w-[72%] px-4 py-2.5 text-[13.5px] leading-relaxed text-white rounded-2xl rounded-br-md"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.18) 0%, rgba(139,92,246,0.12) 100%)',
            border: '1px solid rgba(139,92,246,0.18)',
            boxShadow: '0 1px 8px rgba(99,102,241,0.08)',
          }}
        >
          {message.content}
        </div>
      </motion.div>
    );
  }

  // ── AGENT MESSAGE ──
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex gap-3 max-w-2xl"
    >
      {/* Message content */}
      <div className="flex-1 min-w-0">
        {/* Name */}
        <span className="text-[12px] font-bold text-chrome-400 mb-1.5 block" style={{ letterSpacing: '-0.03em' }}>fryn</span>

        {/* Text bubble */}
        <div className="rounded-2xl rounded-tl-md px-4 py-3"
          style={{
            background: 'linear-gradient(170deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.015) 100%)',
            border: '1px solid rgba(255,255,255,0.07)',
            boxShadow: '0 2px 16px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          <div className="text-[13.5px] leading-[1.75] text-chrome-300">
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="mb-2.5 last:mb-0">{children}</p>,
                strong: ({ children }) => <strong className="font-semibold text-chrome-100">{children}</strong>,
                em: ({ children }) => <em className="text-chrome-400 not-italic text-[12.5px]">{children}</em>,
                code: ({ children }) => (
                  <code className="px-1.5 py-0.5 rounded-md text-xs font-mono bg-white/[0.06] border border-white/[0.05] text-indigo-300">
                    {children}
                  </code>
                ),
                ul: ({ children }) => <ul className="space-y-1.5 my-2.5">{children}</ul>,
                ol: ({ children }) => <ol className="space-y-1.5 my-2.5 list-decimal list-inside">{children}</ol>,
                li: ({ children }) => (
                  <li className="flex items-start gap-2.5 text-[13px]">
                    <span className="text-indigo-400/60 mt-[7px] text-[6px] flex-shrink-0">●</span>
                    <span className="flex-1">{children}</span>
                  </li>
                ),
                h3: ({ children }) => (
                  <h3 className="text-[13.5px] font-semibold text-chrome-100 mt-4 mb-2 flex items-center gap-2">
                    <span className="h-px w-3 bg-indigo-400/30" />
                    {children}
                  </h3>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-2 border-amber-400/30 pl-3 my-3 text-[12.5px] text-amber-200/70 italic">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Action results — below the message */}
        {message.actions && message.actions.length > 0 && (
          <div className="mt-2.5 space-y-2.5">
            {message.actions.map((rawAction: any, i: number) => {
              const action = rawAction.data || rawAction;
              const isSwap = action.input && action.output && action.output_amount;
              const isPrediction = action.events || (action.markets && action.title);
              const isChart = action.candles && action.candles.length > 1;
              const isTokenInfo = action.symbol && action.price !== undefined && action.mcap !== undefined;

              if (isSwap) {
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                    <SwapCard action={action} />
                  </motion.div>
                );
              }
              if (isPrediction) {
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                    <PredictionCard action={action} />
                  </motion.div>
                );
              }
              if (isChart) {
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                    <ChartCard action={action} />
                  </motion.div>
                );
              }
              if (isTokenInfo) {
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                    <TokenCard action={action} />
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs"
                  style={{
                    background: action.success ? 'rgba(52,211,153,0.05)' : 'rgba(239,68,68,0.05)',
                    border: `1px solid ${action.success ? 'rgba(52,211,153,0.12)' : 'rgba(239,68,68,0.12)'}`,
                  }}
                >
                  <span className={`mt-px ${action.success ? 'text-emerald-400' : 'text-red-400'}`}>
                    {action.success ? '✓' : '✗'}
                  </span>
                  <span className="text-chrome-400">
                    {action.message || (action.success ? 'Action completed' : 'Action failed')}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
