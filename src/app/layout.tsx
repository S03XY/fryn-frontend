import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/providers/Providers';

export const metadata: Metadata = {
  title: 'Fryn — Your Personal Crypto Finance Partner',
  description: 'Fryn is your AI-powered crypto finance partner on Solana. Trade, save, earn, and manage your portfolio — just by talking to it.',
  keywords: 'crypto finance, AI portfolio manager, Solana, DeFi, DCA crypto, yield farming, personal finance, crypto wealth',
  openGraph: {
    title: 'Fryn — Your Personal Crypto Finance Partner',
    description: 'An AI partner that manages your crypto. Trade, earn yield, and track your portfolio through conversation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fryn — Your Personal Crypto Finance Partner',
    description: 'Chat. Talk. Do crypto. Meet Fryn — your personal crypto finance partner on Solana.',
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body style={{ background: '#000000' }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
