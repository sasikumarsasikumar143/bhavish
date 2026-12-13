import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitationConfig';

interface ClosingSectionProps {
  onReplayReveal: () => void;
}

const FLOATING_HEARTS = [
  { id: 1, posClass: '-left-7 top-4', delay: 0, size: 16, color: '#E8A5B2' },
  { id: 2, posClass: '-right-7 top-3', delay: 0.8, size: 19, color: '#C9A25E' },
  { id: 3, posClass: '-left-5 bottom-6', delay: 1.4, size: 14, color: '#C9A25E' },
  { id: 4, posClass: '-right-5 bottom-8', delay: 0.4, size: 15, color: '#E8A5B2' },
];

export const ClosingSection: React.FC<ClosingSectionProps> = ({ onReplayReveal }) => {
  const prefersReducedMotion = useReducedMotion();
  const { closing, portraits } = INVITATION_CONFIG;

  return (
    <footer
      id="closing"
      className="relative z-10 overflow-hidden px-4 pt-14 pb-24 sm:px-6 sm:pt-20 sm:pb-28"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="glass-luxury relative rounded-[2.25rem] px-6 py-10 sm:px-12 sm:py-14"
        >
          {/* Floating hearts positioned cleanly around the family portrait */}
          <div className="relative mx-auto mb-7 flex w-fit items-center justify-center">
            {FLOATING_HEARTS.map((heart) => (
              <motion.div
                key={heart.id}
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -10, 0],
                        scale: [0.95, 1.15, 0.95],
                        opacity: [0.6, 1, 0.6],
                      }
                }
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: heart.delay,
                }}
                className={`pointer-events-none absolute z-20 ${heart.posClass}`}
              >
                <Heart
                  style={{ width: heart.size, height: heart.size, color: heart.color }}
                  className="fill-current drop-shadow-xs"
                />
              </motion.div>
            ))}

            <div className="relative h-44 w-44 rounded-full p-2 bg-gradient-to-br from-[#e7cfa0] via-[#fffdf9] to-[#c9a25e] shadow-[0_22px_50px_-14px_rgba(156,120,59,0.42)] sm:h-52 sm:w-52">
              <img
                src={portraits.family.image}
                alt={portraits.family.alt}
                className="h-full w-full rounded-full object-cover object-top ring-2 ring-white"
                loading="lazy"
              />
            </div>
          </div>

          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#9c783b] uppercase">
            {closing.eyebrow}
          </p>

          <h2 className="font-serif-luxury mt-3 text-2xl font-bold tracking-wide text-[#252940] sm:text-4xl">
            {closing.heading}
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#6b5e53] sm:text-base">
            {closing.message}
          </p>

          <div className="mt-7 space-y-1">
            <p className="font-script-luxury text-3xl text-[#9c783b] sm:text-4xl">
              {closing.signOffLabel}
            </p>
            <p className="text-sm font-bold tracking-[0.2em] text-[#252940] uppercase sm:text-base">
              {closing.hosts}
            </p>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#c9a25e]/35 bg-white/85 px-5 py-2 text-xs font-semibold tracking-wider text-[#9c783b] sm:text-sm">
            <Heart className="h-3.5 w-3.5 fill-[#e8a5b2] text-[#e8a5b2]" aria-hidden="true" />
            <span>{closing.footerLine}</span>
            <Heart className="h-3.5 w-3.5 fill-[#e8a5b2] text-[#e8a5b2]" aria-hidden="true" />
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onReplayReveal}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#6b5e53] uppercase transition-colors hover:text-[#9c783b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Top &amp; Replay Reveal</span>
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
