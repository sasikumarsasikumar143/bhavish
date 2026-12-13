import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, MailOpen } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitationConfig';
import { FloatingPhotoFrames } from './FloatingPhotoFrames';

interface WelcomeScreenProps {
  onOpenInvitation: () => void;
  isRevealed: boolean;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onOpenInvitation,
  isRevealed,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const { welcome } = INVITATION_CONFIG;

  const handleClick = () => {
    setIsOpening(true);
    window.setTimeout(
      () => {
        onOpenInvitation();
        setIsOpening(false);
      },
      prefersReducedMotion ? 50 : 480,
    );
  };

  return (
    <section
      id="welcome"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-12 pb-10 sm:px-6 sm:py-10"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#c9a25e]/40 bg-white/75 px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-[#9c783b] uppercase shadow-xs backdrop-blur-md sm:text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#c9a25e]" aria-hidden="true" />
          <span>{welcome.eyebrow}</span>
        </motion.div>

        {/* Warm intro & main headline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-serif-luxury text-lg italic text-[#6b5e53] sm:text-xl"
        >
          {welcome.lead}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="font-serif-luxury mt-0.5 text-4xl font-bold tracking-tight text-[#252940] sm:text-5xl md:text-6xl"
        >
          {welcome.heading}
        </motion.h1>

        {/* Floating family circular portraits */}
        <div className="my-1 w-full sm:my-2">
          <FloatingPhotoFrames />
        </div>

        {/* Parents signature */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="mb-4 space-y-0.5"
        >
          <p className="font-script-luxury text-2xl text-[#9c783b] sm:text-3xl">
            {welcome.closingLabel}
          </p>
          <p className="text-sm font-semibold tracking-[0.18em] text-[#252940] uppercase sm:text-base">
            {welcome.hosts}
          </p>
        </motion.div>

        {/* Animated luxury invitation envelope + wax seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mb-5 flex flex-col items-center"
        >
          <motion.div
            animate={
              isOpening
                ? { y: -8, scale: 1.05 }
                : prefersReducedMotion
                  ? undefined
                  : { y: [-3, 3, -3] }
            }
            transition={
              isOpening
                ? { duration: 0.35 }
                : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
            }
            onClick={handleClick}
            role="presentation"
            className="relative cursor-pointer"
          >
            {/* Envelope body */}
            <div className="relative h-24 w-44 rounded-xl border border-[#c9a25e]/55 bg-gradient-to-br from-[#fffdf9] via-[#faf3e5] to-[#f1e2c5] shadow-[0_18px_40px_-12px_rgba(156,120,59,0.35)] sm:h-28 sm:w-52">
              {/* Inner invitation card rising cleanly only when opening */}
              <motion.div
                initial={{ y: 8, opacity: 0 }}
                animate={
                  isOpening || isRevealed
                    ? { y: -24, opacity: 1 }
                    : { y: 8, opacity: 0 }
                }
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-x-3 top-1 z-0 rounded-lg border border-[#c9a25e]/45 bg-white px-2 py-2 text-center shadow-sm"
              >
                <p className="font-serif-luxury text-[10px] font-semibold tracking-[0.2em] text-[#9c783b] uppercase">
                  1st Birthday
                </p>
                <p className="font-serif-luxury text-xs font-bold tracking-wider text-[#252940]">
                  BHAVISH
                </p>
              </motion.div>

              {/* Envelope pocket folds */}
              <div className="relative z-10 h-full w-full overflow-hidden rounded-xl">
                <svg
                  viewBox="0 0 224 128"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 128 L112 56 L224 128 Z"
                    fill="rgba(245, 234, 212, 0.98)"
                    stroke="rgba(201,162,94,0.45)"
                    strokeWidth="1"
                  />
                  <path
                    d="M0 0 L112 72 L0 128 Z"
                    fill="rgba(255, 250, 241, 0.94)"
                    stroke="rgba(201,162,94,0.3)"
                    strokeWidth="1"
                  />
                  <path
                    d="M224 0 L112 72 L224 128 Z"
                    fill="rgba(250, 242, 227, 0.94)"
                    stroke="rgba(201,162,94,0.3)"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Top animated flap */}
              <motion.div
                animate={
                  isOpening || isRevealed
                    ? { rotateX: 165, opacity: 0.65 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 sm:h-16"
              >
                <svg viewBox="0 0 224 72" className="h-full w-full" preserveAspectRatio="none">
                  <path
                    d="M0 0 L112 68 L224 0 Z"
                    fill="#FBF5E8"
                    stroke="rgba(201,162,94,0.6)"
                    strokeWidth="1.2"
                  />
                </svg>
              </motion.div>

              {/* Gold wax seal */}
              <motion.div
                animate={
                  isOpening || isRevealed
                    ? { scale: 0.75, opacity: 0 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.25 }}
                className="absolute top-1/2 left-1/2 z-30 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fff7e2] bg-gradient-to-br from-[#e4c686] via-[#c9a25e] to-[#9c783b] text-white shadow-md"
              >
                <MailOpen className="h-4 w-4" aria-hidden="true" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Prominent Glowing CTA Button */}
        <motion.button
          type="button"
          onClick={handleClick}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.035, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#9c783b] via-[#c9a25e] to-[#9c783b] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-[0_16px_38px_-8px_rgba(156,120,59,0.55)] transition-shadow hover:shadow-[0_22px_45px_-8px_rgba(201,162,94,0.72)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a25e] sm:px-9 sm:py-4 sm:text-sm"
        >
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
          )}
          <span className="relative z-10">{welcome.ctaLabel}</span>
        </motion.button>
      </div>
    </section>
  );
};
