'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';

export function CTASection() {
  const { connected } = useWallet();
  const { setVisible } = useWalletModal();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.85, 1, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0.5]);
  const y = useTransform(scrollYProgress, [0, 0.3], [60, 0]);

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-3xl mx-auto text-center"
      style={{ scale, opacity, y }}
    >
      {/* Ambient glow image */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: 'url(/images/cta-glow.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.08,
          filter: 'blur(40px)',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
        }}
      />

      <div
        className="rounded-2xl p-px relative"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 40%, rgba(255,255,255,0.04) 100%)',
        }}
      >
        <div
          className="rounded-2xl px-8 sm:px-16 py-14"
          style={{
            background: 'linear-gradient(180deg, #0c0c0e 0%, #080809 100%)',
          }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-chrome tracking-tight mb-3">
            Meet your partner.
          </h2>
          <p className="text-sm text-chrome-600 mb-8 max-w-md mx-auto">
            Connect your wallet and meet your crypto finance partner.
            Real prices, real strategies, zero risk. Go live when you're ready.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {connected ? (
              <a href="/app" className="btn-primary px-8 py-3 text-sm font-medium">
                Get Started
              </a>
            ) : (
              <button
                onClick={() => setVisible(true)}
                className="btn-primary px-8 py-3 text-sm font-medium cursor-pointer"
              >
                Connect Wallet
              </button>
            )}
            <span className="text-xs text-chrome-700">Phantom · Solflare · WalletConnect</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
