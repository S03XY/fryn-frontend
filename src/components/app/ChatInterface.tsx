'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from '@/hooks/useChat';
import { ChatInput } from '@/components/app/ChatInput';
import { ChatMessage } from '@/components/app/ChatMessage';
import { AIThinking } from '@/components/app/AIThinking';

export function ChatInterface() {
  const { messages, isTyping } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="h-full flex flex-col">
      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 sm:px-6 pt-8 pb-4"
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="max-w-2xl mx-auto space-y-6">
          <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
          </AnimatePresence>

          {isTyping && <AIThinking />}
          <div ref={bottomRef} className="h-1" />
        </div>
      </div>

      {/* Input — pinned bottom with fade edge */}
      <div className="relative flex-shrink-0">
        <div className="absolute -top-8 inset-x-0 h-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        <div className="px-4 sm:px-6 pb-4 pt-2">
          <ChatInput />
        </div>
      </div>
    </div>
  );
}
