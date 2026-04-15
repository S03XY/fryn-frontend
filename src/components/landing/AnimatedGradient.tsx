'use client';

import { useRef, useEffect } from 'react';
import { useSpring, animated } from '@react-spring/web';

/**
 * Animated gradient mesh background.
 * Three color orbs drift with spring physics, creating a living ambient background.
 */
export function AnimatedGradient() {
  const [orb1, apiOrb1] = useSpring(() => ({
    x: 30,
    y: 25,
    config: { mass: 8, tension: 8, friction: 40 },
  }));

  const [orb2, apiOrb2] = useSpring(() => ({
    x: 70,
    y: 60,
    config: { mass: 10, tension: 6, friction: 45 },
  }));

  const [orb3, apiOrb3] = useSpring(() => ({
    x: 50,
    y: 80,
    config: { mass: 6, tension: 10, friction: 35 },
  }));

  useEffect(() => {
    let frame: number;
    let t = 0;

    const animate = () => {
      t += 0.003;

      apiOrb1.start({
        x: 30 + Math.sin(t * 0.7) * 15 + Math.cos(t * 0.3) * 8,
        y: 25 + Math.cos(t * 0.5) * 12 + Math.sin(t * 0.8) * 5,
      });

      apiOrb2.start({
        x: 70 + Math.sin(t * 0.4 + 2) * 12 + Math.cos(t * 0.6) * 10,
        y: 60 + Math.cos(t * 0.6 + 1) * 15 + Math.sin(t * 0.3) * 8,
      });

      apiOrb3.start({
        x: 50 + Math.sin(t * 0.5 + 4) * 18 + Math.cos(t * 0.4) * 6,
        y: 80 + Math.cos(t * 0.7 + 3) * 10 + Math.sin(t * 0.5) * 12,
      });

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [apiOrb1, apiOrb2, apiOrb3]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <animated.div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          left: orb1.x.to((v) => `${v}%`),
          top: orb1.y.to((v) => `${v}%`),
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(255,255,255,0.018) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <animated.div
        className="absolute rounded-full"
        style={{
          width: 400,
          height: 400,
          left: orb2.x.to((v) => `${v}%`),
          top: orb2.y.to((v) => `${v}%`),
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(255,255,255,0.014) 0%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />
      <animated.div
        className="absolute rounded-full"
        style={{
          width: 350,
          height: 350,
          left: orb3.x.to((v) => `${v}%`),
          top: orb3.y.to((v) => `${v}%`),
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(255,255,255,0.012) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
    </div>
  );
}
