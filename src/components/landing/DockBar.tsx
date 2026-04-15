'use client';

import { useRef, MouseEvent as ReactMouseEvent } from 'react';
import { useSpring, animated, config } from '@react-spring/web';

/**
 * macOS Dock-style capability bar.
 * Items magnify with spring physics when cursor approaches.
 */

const ITEMS = [
  { label: 'Swap', icon: '⟳' },
  { label: 'DCA', icon: '⏱' },
  { label: 'Limit', icon: '◎' },
  { label: 'Portfolio', icon: '◈' },
  { label: 'Yield', icon: '⊕' },
  { label: 'Search', icon: '⊙' },
];

export function DockBar() {
  return (
    <div className="flex items-end justify-center gap-1">
      {ITEMS.map((item) => (
        <DockItem key={item.label} label={item.label} icon={item.icon} />
      ))}
    </div>
  );
}

function DockItem({ label, icon }: { label: string; icon: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const [spring, api] = useSpring(() => ({
    scale: 1,
    y: 0,
    config: { mass: 0.5, tension: 400, friction: 18 },
  }));

  const [labelSpring, labelApi] = useSpring(() => ({
    opacity: 0,
    y: 4,
    config: config.wobbly,
  }));

  const handleEnter = () => {
    api.start({ scale: 1.35, y: -8 });
    labelApi.start({ opacity: 1, y: 0 });
  };

  const handleLeave = () => {
    api.start({ scale: 1, y: 0 });
    labelApi.start({ opacity: 0, y: 4 });
  };

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center cursor-default"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Label tooltip */}
      <animated.div
        className="absolute -top-7 px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] whitespace-nowrap pointer-events-none"
        style={{ opacity: labelSpring.opacity, transform: labelSpring.y.to((v) => `translateY(${v}px)`) }}
      >
        <span className="text-xs font-mono text-chrome-400">{label}</span>
      </animated.div>

      {/* Icon */}
      <animated.div
        className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/[0.06] transition-colors duration-200"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))',
          transform: spring.scale.to((s) => `scale(${s})`),
          translateY: spring.y,
          boxShadow: spring.scale.to((s) =>
            s > 1.1
              ? '0 8px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06) inset'
              : '0 2px 8px rgba(0,0,0,0.2)'
          ),
        }}
      >
        <span className="text-base text-chrome-400">{icon}</span>
      </animated.div>
    </div>
  );
}
