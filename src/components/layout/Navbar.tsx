'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { toggleTheme } from '@/store/slices/themeSlice';
import { Sun, Moon } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export function Navbar() {
  const dispatch = useDispatch();
  const { mode } = useSelector((s: RootState) => s.theme);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-6 pt-5"
    >
      <div
        className={`flex items-center justify-between gap-8 px-5 py-3 rounded-2xl transition-all duration-500 ${
          scrolled
            ? 'glass-2 shadow-float min-w-[640px]'
            : 'min-w-[640px]'
        }`}
        style={{ maxWidth: 720 }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 no-select">
          <span className="text-[17px] font-bold text-white" style={{ letterSpacing: '-0.04em' }}>fryn</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-1">
          {['Features', 'Capabilities', 'Built On'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="px-3.5 py-1.5 rounded-xl text-[13px] font-medium text-white/50 hover:text-white hover:bg-white/06 transition-all duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Link href="/app">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary text-[13px] py-[7px] px-4 rounded-xl"
            >
              Launch App
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
