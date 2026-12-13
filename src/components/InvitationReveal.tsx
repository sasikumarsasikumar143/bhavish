import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BirthdayPoster } from './BirthdayPoster';

interface InvitationRevealProps {
  revealCount: number;
}

export const InvitationReveal: React.FC<InvitationRevealProps> = ({ revealCount }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="invitation"
      className="relative z-10 scroll-mt-10 px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-8 text-center sm:mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9a25e]/35 bg-white/75 px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-[#9c783b] uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#c9a25e]" aria-hidden="true" />
            <span>The Royal Invitation</span>
          </div>
          <h2 className="font-serif-luxury mt-3 text-3xl font-bold text-[#252940] sm:text-4xl">
            Celebrate Bhavish Turning One
          </h2>
        </motion.div>

        {/* 3D Unfolding / Flip-In Reveal */}
        <motion.div
          key={revealCount}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, rotateX: -22, y: 42, scale: 0.94 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, rotateX: 0, y: 0, scale: 1 }
          }
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: 'top center', perspective: 1400 }}
        >
          <BirthdayPoster />
        </motion.div>
      </div>
    </section>
  );
};
