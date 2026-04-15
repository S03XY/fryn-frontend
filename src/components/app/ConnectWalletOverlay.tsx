'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { useWalletAuth } from '@/hooks/useWalletAuth';
import { useEffect } from 'react';

export function ConnectWalletOverlay() {
  const { connected, publicKey } = useWallet();
  const { setVisible } = useWalletModal();
  const { authenticate } = useWalletAuth();

  useEffect(() => {
    if (connected && publicKey) authenticate();
  }, [connected, publicKey, authenticate]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 flex items-center justify-center"
        style={{ backdropFilter: 'blur(40px)', background: 'rgba(0,0,0,0.8)' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.05 }}
          className="w-full max-w-sm mx-6 relative metal-card-raised"
          style={{ padding: '40px 32px' }}
        >
          {/* Top chrome edge highlight */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

          <div className="relative text-center">
            {/* Icon */}
            <div className="mx-auto mb-7 flex items-center justify-center">
              <span className="text-2xl font-bold text-white" style={{ letterSpacing: '-0.04em' }}>fryn</span>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-chrome-100 mb-2">Welcome to Fryn</h2>
            <p className="text-sm text-chrome-600 mb-8 leading-relaxed">
              Connect your wallet and let Fryn manage your crypto finances.
            </p>

            {/* Features */}
            <div className="space-y-3 mb-8 text-left">
              {[
                { icon: '◎', text: 'Non-custodial — your keys, your crypto' },
                { icon: '⬡', text: 'Works with Phantom, Solflare & more' },
                { icon: '◈', text: 'Powered by Jupiter Exchange' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-sm font-mono w-5 text-center flex-shrink-0 text-chrome-500">{item.icon}</span>
                  <span className="text-xs text-chrome-500">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setVisible(true)}
              className="btn-primary w-full justify-center py-3.5 text-sm cursor-pointer"
              style={{ borderRadius: 12 }}
            >
              Connect Wallet
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </motion.button>

            <p className="text-xs text-chrome-700 mt-4">
              Sign a message to verify wallet ownership. No gas fees.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
