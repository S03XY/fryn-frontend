import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fryn | Your Personal Crypto Finance Partner',
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
