import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import { Crown, Heart, MapPin, Image as ImageIcon, X } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitationConfig';
import { LocationQRCode } from './LocationQRCode';

export const BirthdayPoster: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [showKeepsakeModal, setShowKeepsakeModal] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { poster, eventYear, googleMapsUrl } = INVITATION_CONFIG;

  return (
    <div className="mx-auto w-full max-w-3xl" style={{ perspective: 1200 }}>
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative overflow-hidden rounded-[2rem] border border-[#c9a25e]/55 bg-gradient-to-br from-[#fffdf9] via-[#faf4e8] to-[#f4ead7] p-4 shadow-[0_32px_75px_-18px_rgba(37,41,64,0.18),0_12px_30px_-10px_rgba(201,162,94,0.28)] sm:p-8"
      >
        {/* Soft pastel watercolor ambient corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-[#dde9f4]/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#f6dfe4]/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-[#e7cfa0]/30 blur-3xl"
        />

        {/* Inner embossed gold double frame */}
        <div className="relative rounded-[1.5rem] border border-[#c9a25e]/45 bg-[#fffdf9]/80 px-5 py-8 backdrop-blur-xs sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute inset-2 rounded-[1.2rem] border border-[#c9a25e]/25" />

          {/* Corner gold star accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 text-xs text-[#c9a25e]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 text-xs text-[#c9a25e]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 text-xs text-[#c9a25e]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 text-xs text-[#c9a25e]"
          >
            ✦
          </span>

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* YOU ARE INVITED TO */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c9a25e] sm:w-12" />
              <p className="text-[11px] font-bold tracking-[0.28em] text-[#252940] uppercase sm:text-xs">
                {poster.eyebrow}
              </p>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#c9a25e] sm:w-12" />
            </div>

            <Heart
              className="mt-2 h-3.5 w-3.5 text-[#c9a25e]"
              aria-hidden="true"
            />

            {/* Golden 1st Birthday emblem */}
            <div className="mt-3 flex flex-col items-center">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#c9a25e]/40 bg-[#faf4e8] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#9c783b]">
                <Crown className="h-3.5 w-3.5 text-[#c9a25e]" aria-hidden="true" />
                <span>{poster.milestoneBadge}</span>
              </div>
            </div>

            {/* Ribbon banner for BHAVISH */}
            <div className="relative mt-4 inline-flex items-center justify-center">
              <div className="relative rounded-full border border-[#c9a25e]/70 bg-gradient-to-r from-[#f1dcaf] via-[#fbf0d7] to-[#e6c37d] px-8 py-2.5 shadow-[0_10px_24px_-10px_rgba(156,120,59,0.5)] sm:px-12 sm:py-3">
                <span
                  aria-hidden="true"
                  className="mr-3 text-xs text-[#252940]/70"
                >
                  ♥
                </span>
                <h2 className="font-serif-luxury inline-block text-3xl font-bold tracking-[0.16em] text-[#252940] uppercase sm:text-5xl">
                  {poster.childName}
                </h2>
                <span
                  aria-hidden="true"
                  className="ml-3 text-xs text-[#252940]/70"
                >
                  ♥
                </span>
              </div>
            </div>

            {/* Exact milestone copy */}
            <div className="mt-6 max-w-lg space-y-1.5 text-sm leading-relaxed text-[#4b4540] italic sm:text-base">
              <p className="font-serif-luxury text-lg font-medium sm:text-xl">
                {poster.line1}
              </p>
              <p className="font-serif-luxury text-base sm:text-lg">
                {poster.line2}
              </p>
            </div>

            {/* Date & Time centerpiece */}
            <div className="mt-7 w-full max-w-md rounded-2xl border border-[#c9a25e]/35 bg-white/75 px-4 py-5 shadow-xs sm:px-6">
              <p className="text-xs font-bold tracking-[0.34em] text-[#252940] uppercase sm:text-sm">
                {poster.dayOfWeek}
              </p>

              <div className="mt-3 grid grid-cols-3 items-center gap-2 border-y border-[#c9a25e]/30 py-3">
                <div className="text-right pr-2 sm:pr-4">
                  <span className="text-xs font-bold tracking-[0.16em] text-[#252940] uppercase sm:text-sm">
                    {poster.month}
                  </span>
                  <span className="block text-[11px] font-medium tracking-widest text-[#9c783b]">
                    {eventYear}
                  </span>
                </div>

                <div className="flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#c9a25e] bg-gradient-to-br from-[#f8e7be] via-[#e7c57c] to-[#d4a957] shadow-md sm:h-20 sm:w-20">
                    <span className="font-serif-luxury text-3xl font-bold text-[#252940] sm:text-4xl">
                      {poster.dayNumber}
                    </span>
                  </div>
                </div>

                <div className="text-left pl-2 sm:pl-4">
                  <span className="text-xs font-bold tracking-[0.12em] text-[#252940] uppercase sm:text-sm">
                    {poster.time}
                  </span>
                </div>
              </div>
            </div>

            {/* Venue + QR layout */}
            <div className="mt-7 grid w-full items-center gap-6 md:grid-cols-[1fr_auto]">
              <div className="flex flex-col items-center rounded-2xl border border-[#c9a25e]/25 bg-[#faf6ee]/80 px-5 py-5 text-center">
                <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.26em] text-[#9c783b] uppercase">
                  <MapPin className="h-4 w-4 text-[#252940]" aria-hidden="true" />
                  <span>{poster.venueHeading}</span>
                </div>

                <address className="not-italic space-y-0.5 text-sm leading-relaxed text-[#252940] sm:text-base">
                  {poster.venueLines.map((line, index) => (
                    <p
                      key={line}
                      className={index === 0 ? 'font-bold' : 'font-medium text-[#4b4540]'}
                    >
                      {line}
                    </p>
                  ))}
                </address>
              </div>

              <div className="flex justify-center">
                <LocationQRCode
                  url={googleMapsUrl}
                  caption={poster.qrCaption}
                  size={104}
                  compact
                />
              </div>
            </div>

            {/* Hosts sign-off */}
            <div className="mt-8 border-t border-[#c9a25e]/30 pt-5 w-full max-w-sm">
              <p className="font-serif-luxury text-base italic text-[#6b5e53] sm:text-lg">
                {poster.complimentsLabel}
              </p>
              <p className="mt-1 text-sm font-bold tracking-[0.18em] text-[#252940] uppercase sm:text-base">
                {poster.hostsCaps}
              </p>
              <Heart
                className="mx-auto mt-2.5 h-3.5 w-3.5 text-[#9c783b]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </motion.article>

      {/* Keepsake card preview trigger */}
      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={() => setShowKeepsakeModal(true)}
          className="glass-luxury inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider text-[#252940] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e]"
        >
          <ImageIcon className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
          <span>View Keepsake Invitation Card</span>
        </button>
      </div>

      {/* Modal for viewing the uploaded keepsake invitation card */}
      <AnimatePresence>
        {showKeepsakeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowKeepsakeModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252940]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Keepsake invitation card preview"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#c9a25e]/50 bg-[#fffdf9] p-3 shadow-2xl sm:p-4"
            >
              <button
                type="button"
                onClick={() => setShowKeepsakeModal(false)}
                aria-label="Close keepsake invitation preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#252940] shadow-md transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={poster.keepsakeImage}
                alt="Illustrated keepsake birthday invitation card for Bhavish"
                className="w-full rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
