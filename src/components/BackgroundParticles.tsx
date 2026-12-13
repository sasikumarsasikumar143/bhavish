import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  kind: 'orb' | 'star' | 'heart';
  color: string;
}

interface BalloonSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  fill: string;
  highlight: string;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '6%', top: '14%', size: 6, duration: 7.5, delay: 0.2, kind: 'star', color: '#C9A25E' },
  { id: 2, left: '15%', top: '68%', size: 10, duration: 9, delay: 1.1, kind: 'orb', color: '#E7CFA0' },
  { id: 3, left: '24%', top: '28%', size: 8, duration: 8.2, delay: 0.6, kind: 'heart', color: '#E8A5B2' },
  { id: 4, left: '34%', top: '82%', size: 7, duration: 10.5, delay: 1.8, kind: 'star', color: '#C9A25E' },
  { id: 5, left: '44%', top: '18%', size: 12, duration: 11, delay: 0.4, kind: 'orb', color: '#DDE9F4' },
  { id: 6, left: '56%', top: '74%', size: 8, duration: 8.8, delay: 2.2, kind: 'star', color: '#DFBF80' },
  { id: 7, left: '66%', top: '22%', size: 9, duration: 9.4, delay: 1.3, kind: 'heart', color: '#E8A5B2' },
  { id: 8, left: '76%', top: '58%', size: 11, duration: 10.2, delay: 0.9, kind: 'orb', color: '#E7CFA0' },
  { id: 9, left: '86%', top: '16%', size: 7, duration: 7.8, delay: 1.7, kind: 'star', color: '#C9A25E' },
  { id: 10, left: '92%', top: '76%', size: 9, duration: 9.6, delay: 0.5, kind: 'orb', color: '#F6DFE4' },
  { id: 11, left: '11%', top: '44%', size: 7, duration: 8.5, delay: 2.5, kind: 'star', color: '#C9A25E' },
  { id: 12, left: '81%', top: '38%', size: 8, duration: 9.2, delay: 1.9, kind: 'heart', color: '#C9A25E' },
];

const BALLOONS: BalloonSpec[] = [
  { id: 1, left: '7%', size: 42, duration: 22, delay: 0, driftX: 18, fill: '#F3E5CC', highlight: '#FFFDF8' },
  { id: 2, left: '20%', size: 34, duration: 26, delay: 4, driftX: -14, fill: '#DCE8F5', highlight: '#F8FBFF' },
  { id: 3, left: '78%', size: 38, duration: 24, delay: 2, driftX: 16, fill: '#F6DFE4', highlight: '#FFF8FA' },
  { id: 4, left: '90%', size: 46, duration: 28, delay: 6, driftX: -18, fill: '#E5C88B', highlight: '#FFF7E4' },
  { id: 5, left: '52%', size: 30, duration: 30, delay: 9, driftX: 12, fill: '#EAE0D2', highlight: '#FFFFFF' },
];

export const BackgroundParticles: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Dreamy soft ambient bokeh glows */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#f6dfe4]/45 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#dde9f4]/50 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#e7cfa0]/25 blur-3xl" />

      {/* Gently drifting golden stars, hearts & stardust */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          style={{ left: p.left, top: p.top }}
          className="absolute"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [-10, 12, -10],
                  x: [-5, 6, -5],
                  opacity: [0.35, 0.85, 0.35],
                  scale: [0.92, 1.15, 0.92],
                }
          }
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        >
          {p.kind === 'orb' && (
            <span
              className="block rounded-full shadow-[0_0_12px_rgba(201,162,94,0.45)]"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
              }}
            />
          )}
          {p.kind === 'star' && (
            <svg
              width={p.size * 1.8}
              height={p.size * 1.8}
              viewBox="0 0 24 24"
              fill={p.color}
              className="opacity-75 drop-shadow-[0_0_6px_rgba(201,162,94,0.4)]"
            >
              <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
            </svg>
          )}
          {p.kind === 'heart' && (
            <svg
              width={p.size * 1.6}
              height={p.size * 1.6}
              viewBox="0 0 24 24"
              fill={p.color}
              className="opacity-55"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </motion.div>
      ))}

      {/* Soft luxury pastel & champagne balloons drifting upwards */}
      {!prefersReducedMotion &&
        BALLOONS.map((b) => (
          <motion.div
            key={b.id}
            style={{ left: b.left, bottom: '-140px' }}
            className="absolute opacity-55"
            animate={{
              y: ['0vh', '-125vh'],
              x: [0, b.driftX, -b.driftX * 0.6, 0],
            }}
            transition={{
              y: {
                duration: b.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: b.delay,
              },
              x: {
                duration: b.duration * 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: b.delay,
              },
            }}
          >
            <svg
              width={b.size}
              height={b.size * 1.85}
              viewBox="0 0 60 110"
              fill="none"
            >
              <defs>
                <radialGradient id={`balloon-${b.id}`} cx="34%" cy="28%" r="65%">
                  <stop offset="0%" stopColor={b.highlight} />
                  <stop offset="100%" stopColor={b.fill} />
                </radialGradient>
              </defs>
              <ellipse
                cx="30"
                cy="33"
                rx="22"
                ry="27"
                fill={`url(#balloon-${b.id})`}
                stroke="rgba(201,162,94,0.35)"
                strokeWidth="1"
              />
              <path d="M27 60 L33 60 L30 64 Z" fill={b.fill} />
              <path
                d="M30 64 Q24 78 32 90 Q36 98 28 109"
                stroke="rgba(156,120,59,0.45)"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </motion.div>
        ))}
    </div>
  );
};
