'use client';

import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { clearChat } from '@/store/slices/chatSlice';
import { logout } from '@/store/slices/authSlice';
import { useWallet } from '@solana/wallet-adapter-react';
import { shortenAddress } from '@/lib/utils';
import Link from 'next/link';

const NAV_ITEMS = [
  { id: 'swap',      label: 'Swap',           icon: '⟳',  hint: 'Swap tokens at best price' },
  { id: 'dca',       label: 'DCA',            icon: '⏱',  hint: 'Set up recurring buys' },
  { id: 'limit',     label: 'Limit Order',    icon: '◎',  hint: 'Buy/sell at target price' },
  { id: 'portfolio', label: 'Portfolio',      icon: '◈',  hint: 'View all positions' },
  { id: 'prices',    label: 'Price Check',    icon: '↑',  hint: 'Real-time token prices' },
  { id: 'earn',      label: 'Earn',           icon: '⊕',  hint: 'Deposit to earn yield' },
  { id: 'predict',   label: 'Predictions',    icon: '⬡',  hint: 'Prediction markets' },
  { id: 'search',    label: 'Token Search',   icon: '⊙',  hint: 'Find any Solana token' },
];

export function AppSidebar() {
  const dispatch = useDispatch();
  const { isAuthenticated, walletAddress } = useSelector((s: RootState) => s.auth);
  const { disconnect } = useWallet();

  const handleLogout = () => {
    disconnect();
    dispatch(logout());
  };

  return (
    <motion.aside
      initial={{ x: -12, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col h-screen w-56 flex-shrink-0 bg-surface-1"
      style={{ borderRight: '1px solid rgba(255,255,255,0.04)' }}
    >
      {/* Logo */}
      <div className="px-4 pt-5 pb-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="text-sm font-bold text-chrome-200" style={{ letterSpacing: '-0.04em' }}>fryn</span>
          <span className="text-sm font-semibold tracking-tight text-chrome-200">fryn</span>
        </Link>
      </div>

      {/* New chat */}
      <div className="px-3 mb-3">
        <button
          onClick={() => dispatch(clearChat())}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-chrome-500 hover:text-chrome-200 hover:bg-white/[0.04] transition-all duration-200 cursor-pointer"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          New conversation
        </button>
      </div>

      {/* Divider */}
      <div className="mx-4 mb-3 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      {/* Nav label */}
      <div className="px-5 mb-1.5">
        <span className="text-xs font-medium uppercase tracking-widest text-chrome-700">Actions</span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 overflow-y-auto space-y-0.5 pb-4">
        {NAV_ITEMS.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.3 }}
            title={item.hint}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-chrome-600 hover:text-chrome-200 hover:bg-white/[0.04] transition-all duration-200 group cursor-pointer"
          >
            <span className="text-sm w-4 text-center text-chrome-700 group-hover:text-chrome-400 transition-colors font-mono">
              {item.icon}
            </span>
            {item.label}
          </motion.button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-5 space-y-1">
        <div className="mx-1 mb-2 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

        {/* Wallet status */}
        {isAuthenticated && walletAddress && (
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-surface-2 border border-border-subtle">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 flex-shrink-0" />
            <span className="text-xs font-mono text-chrome-500 truncate">{shortenAddress(walletAddress, 5)}</span>
          </div>
        )}

        {/* Logout */}
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-chrome-700 hover:text-red-400/70 hover:bg-red-500/[0.04] transition-all duration-200 cursor-pointer"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4.5 10.5H2.5C2.2 10.5 2 10.3 2 10V2C2 1.7 2.2 1.5 2.5 1.5H4.5M8 8.5L10.5 6L8 3.5M10.5 6H4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Disconnect
          </button>
        )}
      </div>
    </motion.aside>
  );
}
