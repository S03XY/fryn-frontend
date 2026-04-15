'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useChat } from '@/hooks/useChat';
import { ChatInput } from '@/components/app/ChatInput';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getUserName(): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = localStorage.getItem('fryn_profile');
    const profile = raw ? JSON.parse(raw) : null;
    return profile?.name || '';
  } catch { return ''; }
}

export function WelcomeScreen() {
  const { sendMessage } = useChat();
  const { walletAddress } = useSelector((s: RootState) => s.auth);
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    setName(getUserName());
    setGreeting(getGreeting());
  }, []);

  const firstName = name.split(' ')[0];

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-xl w-full">
          {/* Greeting */}
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h1
              className="font-bold text-white mb-2"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', letterSpacing: '-0.03em', lineHeight: 1.15 }}
            >
              {firstName ? `${greeting}, ${firstName}.` : `${greeting}.`}
            </h1>
            <p className="text-chrome-400 text-base" style={{ letterSpacing: '-0.01em' }}>
              I&apos;m Fryn, your crypto finance partner. How can I help?
            </p>
          </motion.div>

        </div>
      </div>

      {/* Input */}
      <div className="relative flex-shrink-0">
        <div className="px-4 sm:px-6 pb-4 pt-2">
          <ChatInput />
        </div>
      </div>
    </div>
  );
}
