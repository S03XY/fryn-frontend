'use client';

import { ReactNode, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useSelector((s: RootState) => s.theme.mode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  return <>{children}</>;
}
