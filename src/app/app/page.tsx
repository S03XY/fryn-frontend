'use client';

import { useState, lazy, Suspense } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { FloatingNav } from '@/components/app/FloatingNav';
import { ChatInterface } from '@/components/app/ChatInterface';
import { WelcomeScreen } from '@/components/app/WelcomeScreen';
import { ConnectWalletOverlay } from '@/components/app/ConnectWalletOverlay';

const Scene3D = lazy(() => import('@/components/app/Scene3D').then(m => ({ default: m.Scene3D })));

export default function AppPage() {
  const { isAuthenticated } = useSelector((s: RootState) => s.auth);
  const { messages } = useSelector((s: RootState) => s.chat);
  const [navOpen, setNavOpen] = useState(true);

  return (
    <div className="h-screen bg-black relative overflow-hidden">
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>

      <div className="relative z-10 h-full flex">
        {isAuthenticated && (
          <FloatingNav open={navOpen} onToggle={() => setNavOpen(!navOpen)} />
        )}

        <main className="flex-1 h-full min-w-0 relative">
          {!isAuthenticated && <ConnectWalletOverlay />}
          {messages.length === 0 ? <WelcomeScreen /> : <ChatInterface />}
        </main>
      </div>
    </div>
  );
}
