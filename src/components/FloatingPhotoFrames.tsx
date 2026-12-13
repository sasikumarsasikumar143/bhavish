import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../config/invitationConfig';

export const FloatingPhotoFrames: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { bhavish, swetha, arunkumar } = INVITATION_CONFIG.portraits;

  return (
    <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-4 sm:py-6">
      {/* Subtle golden halo glow behind centerpiece */}
      <div
        aria-hidden="true"
        className="absolute h-48 w-48 rounded-full bg-gradient-to-tr from-[#e7cfa0]/45 via-[#f6dfe4]/40 to-[#dde9f4]/45 blur-2xl sm:h-60 sm:w-60"
      />

      {/* Left floating frame — Mother Swetha */}
      <motion.figure
        initial={{ opacity: 0, x: -24, scale: 0.85 }}
        animate={{
          opacity: 1,
          x: 0,
          scale: 1,
          y: prefersReducedMotion ? 0 : [-4, 6, -4],
        }}
        transition={{
          opacity: { duration: 0.7, delay: 0.25 },
          x: { duration: 0.7, delay: 0.25 },
          scale: { duration: 0.7, delay: 0.25 },
          y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative z-10 -mr-4 mt-10 flex flex-col items-center sm:-mr-5 sm:mt-12"
      >
        <div className="relative h-20 w-20 rounded-full p-1 bg-gradient-to-br from-[#e7cfa0] via-[#fffdf9] to-[#c9a25e] shadow-[0_14px_30px_-8px_rgba(37,41,64,0.2)] sm:h-24 sm:w-24">
          <img
            src={swetha.image}
            alt={swetha.alt}
            className="h-full w-full rounded-full object-cover object-top ring-2 ring-white/90"
            loading="eager"
          />
        </div>
        <figcaption className="mt-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#6b5e53] uppercase shadow-xs backdrop-blur-sm">
          {swetha.name}
        </figcaption>
      </motion.figure>

      {/* Center hero circular frame — Birthday boy Bhavish */}
      <motion.figure
        initial={{ opacity: 0, y: 18, scale: 0.88 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: prefersReducedMotion ? 0 : [-6, 6, -6],
        }}
        transition={{
          opacity: { duration: 0.8, delay: 0.1 },
          scale: { duration: 0.8, delay: 0.1 },
          y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative z-20 flex flex-col items-center"
      >
        {/* Outer rotating dashed gold accent ring */}
        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-2.5 rounded-full border border-dashed border-[#c9a25e]/45"
        />

        {/* Little crown accent on top */}
        <div
          aria-hidden="true"
          className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#dfbf80] to-[#9c783b] text-white shadow-sm"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M3 18h18v2H3v-2zm0-2L2 7l5.5 4.5L12 5l4.5 6.5L22 7l-1 9H3z" />
          </svg>
        </div>

        <div className="relative h-36 w-36 rounded-full p-1.5 bg-gradient-to-br from-[#dfbf80] via-[#fffdf9] to-[#b58c45] shadow-[0_24px_48px_-12px_rgba(156,120,59,0.38)] sm:h-44 sm:w-44">
          <img
            src={bhavish.image}
            alt={bhavish.alt}
            className="h-full w-full rounded-full object-cover object-center ring-2 ring-[#fffdf9]"
            loading="eager"
          />
        </div>

        <figcaption className="mt-2 rounded-full border border-[#c9a25e]/35 bg-white/90 px-3.5 py-0.5 text-[11px] font-semibold tracking-[0.18em] text-[#9c783b] uppercase shadow-sm backdrop-blur-sm">
          {bhavish.name} • Turning 1
        </figcaption>
      </motion.figure>

      {/* Right floating frame — Father Arunkumar */}
      <motion.figure
        initial={{ opacity: 0, x: 24, scale: 0.85 }}
        animate={{
          opacity: 1,
          x: 0,
          scale: 1,
          y: prefersReducedMotion ? 0 : [5, -5, 5],
        }}
        transition={{
          opacity: { duration: 0.7, delay: 0.3 },
          x: { duration: 0.7, delay: 0.3 },
          scale: { duration: 0.7, delay: 0.3 },
          y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative z-10 -ml-4 mt-10 flex flex-col items-center sm:-ml-5 sm:mt-12"
      >
        <div className="relative h-20 w-20 rounded-full p-1 bg-gradient-to-br from-[#e7cfa0] via-[#fffdf9] to-[#c9a25e] shadow-[0_14px_30px_-8px_rgba(37,41,64,0.2)] sm:h-24 sm:w-24">
          <img
            src={arunkumar.image}
            alt={arunkumar.alt}
            className="h-full w-full rounded-full object-cover object-top ring-2 ring-white/90"
            loading="eager"
          />
        </div>
        <figcaption className="mt-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#6b5e53] uppercase shadow-xs backdrop-blur-sm">
          {arunkumar.name}
        </figcaption>
      </motion.figure>
    </div>
  );
};
