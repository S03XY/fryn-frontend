'use client';

import { useState, useRef, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { useChat } from '@/hooks/useChat';

export function ChatInput() {
  const [input, setInput] = useState('');
  const [focused, setFocused] = useState(false);
  const { sendMessage, isTyping } = useChat();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = input.trim().length > 0 && !isTyping;

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    sendMessage(trimmed);
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 140) + 'px';
  };

  const active = focused || canSend;

  return (
    <div className="relative max-w-2xl mx-auto w-full">
      {/* Ambient glow when focused */}
      {active && (
        <motion.div
          layoutId="input-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute -inset-1 rounded-2xl pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.06) 0%, transparent 70%)',
          }}
        />
      )}

      <div
        className="relative flex items-end gap-2 p-2.5 rounded-2xl transition-all duration-300"
        style={{
          background: active
            ? 'linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0.025))'
            : 'linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.015))',
          border: `1px solid ${active ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.06)'}`,
          boxShadow: active
            ? '0 4px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(139,92,246,0.06)'
            : '0 4px 20px rgba(0,0,0,0.2)',
        }}
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={isTyping}
          placeholder="Tell Fryn what you need..."
          rows={1}
          className="flex-1 bg-transparent border-none outline-none resize-none text-sm py-1.5 px-2 text-chrome-200 placeholder:text-chrome-600 font-mono"
          style={{ lineHeight: '1.6', minHeight: 36, maxHeight: 140, caretColor: '#818cf8' }}
        />

        {/* Audio — coming soon */}
        <motion.button
          disabled
          className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mb-0.5 opacity-25 cursor-not-allowed"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.04)' }}
          title="Voice input — coming soon"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#52525b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </motion.button>

        {/* Send */}
        <motion.button
          onClick={handleSend}
          disabled={!canSend}
          animate={canSend ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0.3 }}
          whileHover={canSend ? { scale: 1.08 } : {}}
          whileTap={canSend ? { scale: 0.92 } : {}}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mb-0.5 cursor-pointer"
          style={{
            background: canSend
              ? 'linear-gradient(135deg, #6366f1, #7c3aed)'
              : 'rgba(255,255,255,0.04)',
            border: `1px solid ${canSend ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.04)'}`,
            boxShadow: canSend ? '0 2px 8px rgba(99,102,241,0.3)' : 'none',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke={canSend ? '#fff' : '#3f3f46'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      </div>

      {/* Keyboard hint */}
      <div className="flex justify-center mt-2">
        <span className="text-[10px] text-chrome-700 font-mono">
          Enter to send · Shift+Enter for new line
        </span>
      </div>
    </div>
  );
}
