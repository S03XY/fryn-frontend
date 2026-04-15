'use client';

import { useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { ChatBubble, CardBubble } from './ChatBubble';
import { SwapCard } from './cards/SwapCard';
import { DCACard } from './cards/DCACard';
import { LimitOrderCard } from './cards/LimitOrderCard';
import { PortfolioCard } from './cards/PortfolioCard';
import { EarnCard } from './cards/EarnCard';

// ─── Types ────────────────────────────────────────────────────────

type Phase = 'entry' | 'main' | 'chat';

interface Message {
  id: string;
  type: 'user' | 'agent' | 'card';
  content?: string;
  card?: ReactNode;
}

// ─── Demo Responses ───────────────────────────────────────────────

const DEMO_RESPONSES: Record<string, { text: string; card: ReactNode }> = {
  'swap 100 USDC to SOL': {
    text: '0.76 SOL at $131.42. Best route across 20+ DEXs.',
    card: <SwapCard />,
  },
  'DCA $10 into SOL daily': {
    text: '$10 → SOL every 24h. 30 executions. Fully automated.',
    card: <DCACard />,
  },
  'set limit order SOL at $120': {
    text: 'Limit order set. $500 → SOL when price hits $120.00.',
    card: <LimitOrderCard />,
  },
  'show portfolio': {
    text: '$4,847.32 across 4 positions. 2 DCA active, 1 limit order watching.',
    card: <PortfolioCard />,
  },
  'show yield opportunities': {
    text: 'Top lending rates on Solana.',
    card: <EarnCard />,
  },
};

const CAPABILITIES = [
  { label: 'Swap', command: 'swap 100 USDC to SOL', desc: 'Instant token exchange' },
  { label: 'DCA', command: 'DCA $10 into SOL daily', desc: 'Automated recurring buys' },
  { label: 'Limit', command: 'set limit order SOL at $120', desc: 'Price-triggered orders' },
  { label: 'Portfolio', command: 'show portfolio', desc: 'Real-time positions' },
  { label: 'Earn', command: 'show yield opportunities', desc: 'Lending & yield' },
];

const STATS = [
  { label: 'Block Time', value: '400ms' },
  { label: 'Tx Fee', value: '<$0.01' },
  { label: 'DEX Sources', value: '20+' },
  { label: 'Settlement', value: 'Instant' },
];

// ─── Component ────────────────────────────────────────────────────

export function ConversationLanding() {
  const [phase, setPhase] = useState<Phase>('entry');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { connected, publicKey } = useWallet();
  const { setVisible } = useWalletModal();

  // Entry → Main transition
  useEffect(() => {
    const t = setTimeout(() => setPhase('main'), 2200);
    return () => clearTimeout(t);
  }, []);

  // Wallet connection
  useEffect(() => {
    if (connected && publicKey) {
      const addr = publicKey.toBase58();
      if (phase === 'main') {
        setPhase('chat');
        setMessages([{
          id: 'welcome',
          type: 'agent',
          content: `${addr.slice(0, 4)}...${addr.slice(-4)} connected. What do you want to trade?`,
        }]);
      } else if (phase === 'chat') {
        setMessages((prev) => [...prev, {
          id: `connected-${Date.now()}`,
          type: 'agent',
          content: `${addr.slice(0, 4)}...${addr.slice(-4)} connected. Your commands are now live.`,
        }]);
      }
    }
  }, [connected, publicKey]);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleCommand = useCallback((text: string) => {
    if (isProcessing) return;
    setPhase('chat');
    setIsProcessing(true);

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, type: 'user', content: text }]);

    const demo = DEMO_RESPONSES[text];

    setTimeout(() => {
      if (demo?.card) {
        setMessages((prev) => [...prev, { id: `c-${Date.now()}`, type: 'card', card: demo.card }]);
      }
      setTimeout(() => {
        setMessages((prev) => [...prev, {
          id: `a-${Date.now()}`,
          type: 'agent',
          content: demo?.text || 'Connect your wallet to execute trades.',
        }]);
        setIsProcessing(false);

        if (!connected) {
          setTimeout(() => {
            setMessages((prev) => [...prev, {
              id: `cta-${Date.now()}`,
              type: 'agent',
              content: 'Connect wallet to go live.',
            }]);
          }, 800);
        }
      }, demo?.card ? 600 : 300);
    }, 400);
  }, [isProcessing, connected]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    handleCommand(inputValue.trim());
    setInputValue('');
  };

  return (
    <div className="fixed inset-0 bg-black flex flex-col">
      {/* ── ENTRY ── */}
      <AnimatePresence>
        {phase === 'entry' && (
          <motion.div
            className="absolute inset-0 z-50 flex flex-col items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              className="display-hero text-chrome font-display"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              fryn
            </motion.h1>
            <motion.div
              className="mt-4 h-px w-16 bg-gradient-to-r from-transparent via-chrome-700 to-transparent"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
            <motion.p
              className="mt-4 text-xs text-chrome-600 font-mono tracking-[0.2em] uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Your Finance Partner
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── MAIN / CHAT ── */}
      {phase !== 'entry' && (
        <>
          {/* ── TOP BAR ── */}
          <motion.header
            className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-4 border-b border-border-subtle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-6">
              <span className="text-sm font-semibold text-chrome-300 tracking-tight">fryn</span>
              <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface-1 border border-border-subtle">
                <div className="w-1 h-1 rounded-full bg-emerald-400/60" />
                <span className="text-xs font-mono text-chrome-600">Solana Mainnet</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Stats */}
              <div className="hidden md:flex items-center gap-4 mr-3">
                {STATS.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-xs text-chrome-700 uppercase tracking-wider">{s.label}</div>
                    <div className="text-xs font-mono text-chrome-400 stat-value">{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="w-px h-6 bg-border-subtle hidden md:block" />

              {connected && publicKey ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-2 border border-border-default">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
                  <span className="text-xs font-mono text-chrome-400">
                    {publicKey.toBase58().slice(0, 4)}...{publicKey.toBase58().slice(-4)}
                  </span>
                </div>
              ) : (
                <motion.button
                  onClick={() => setVisible(true)}
                  className="btn-primary"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Connect Wallet
                </motion.button>
              )}
            </div>
          </motion.header>

          {/* ── CONTENT AREA ── */}
          <div className="flex-1 flex flex-col min-h-0">
            {phase === 'main' && messages.length === 0 ? (
              /* ── LANDING STATE ── */
              <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8">
                <motion.div
                  className="text-center mb-10"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <h1 className="display-title text-chrome mb-3 font-display">
                    A partner that listens.
                  </h1>
                  <p className="text-chrome-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
                    Trade, save, earn, and manage your crypto through natural conversation.
                    No forms. No complexity. Just you and Fryn.
                  </p>
                </motion.div>

                {/* Capability Grid */}
                <motion.div
                  className="grid grid-cols-2 sm:grid-cols-5 gap-2 w-full max-w-2xl mb-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {CAPABILITIES.map((cap, i) => (
                    <motion.button
                      key={cap.label}
                      onClick={() => handleCommand(cap.command)}
                      className="metal-card px-4 py-3 text-left cursor-pointer group"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.06 }}
                      whileHover={{ borderColor: 'rgba(255,255,255,0.14)' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="text-xs font-medium text-chrome-300 group-hover:text-chrome-200 transition-colors">
                        {cap.label}
                      </div>
                      <div className="text-xs text-chrome-700 mt-0.5">{cap.desc}</div>
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            ) : (
              /* ── CHAT STATE ── */
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 sm:px-6"
                style={{ scrollbarWidth: 'none' }}
              >
                <div className="max-w-[560px] mx-auto space-y-3 pt-6 pb-4">
                  {messages.map((msg) => {
                    if (msg.type === 'user') {
                      return <ChatBubble key={msg.id} type="user">{msg.content}</ChatBubble>;
                    }
                    if (msg.type === 'card') {
                      return <CardBubble key={msg.id}>{msg.card}</CardBubble>;
                    }
                    return <ChatBubble key={msg.id} type="agent">{msg.content}</ChatBubble>;
                  })}

                  {/* Processing indicator */}
                  {isProcessing && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2.5 pl-[30px]"
                    >
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-1 h-1 rounded-full bg-chrome-600"
                            animate={{ opacity: [0.2, 0.7, 0.2] }}
                            transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {/* ── INPUT BAR ── */}
            <div className="relative z-20 border-t border-border-subtle">
              <div className="max-w-[560px] mx-auto px-4 sm:px-6 py-4">
                <form onSubmit={handleSubmit}>
                  <div className="relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder={connected ? 'What do you want to trade?' : 'Try a command...'}
                      disabled={isProcessing}
                      className="w-full bg-surface-1 border border-border-default rounded-xl text-sm text-chrome-200 font-mono px-4 py-3 pr-12 outline-none placeholder:text-chrome-700 disabled:opacity-40 focus:border-border-strong transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={isProcessing || !inputValue.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-surface-3 border border-border-default flex items-center justify-center disabled:opacity-20 cursor-pointer hover:bg-surface-4 transition-colors"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-chrome-400">
                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </form>

                {/* Footer */}
                <div className="flex items-center justify-center mt-3">
                  <span className="text-xs text-chrome-800 font-mono tracking-wide">
                    your crypto finance partner · built on Solana & Jupiter
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
