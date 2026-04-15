'use client';

/**
 * Universal loading spinner — use this everywhere in the app for API loading states.
 *
 * Usage:
 *   <Spinner />              — default (16px, no label)
 *   <Spinner size="sm" />    — 12px
 *   <Spinner size="lg" />    — 24px
 *   <Spinner label="loading" /> — with text
 */

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const sizes = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-6 h-6',
};

export function Spinner({ size = 'md', label }: SpinnerProps) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`${sizes[size]} rounded-full border border-transparent border-t-chrome-500 border-r-chrome-700`}
        style={{ animation: 'ringRotate 0.8s linear infinite' }}
      />
      {label && <span className="text-xs text-chrome-700 font-mono">{label}</span>}
    </div>
  );
}
