import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Navigation, Calendar, Clock, Copy, Check, ExternalLink } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitationConfig';
import { LocationQRCode } from './LocationQRCode';

export const VenueSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const { venue, poster, eventYear, googleMapsUrl } = INVITATION_CONFIG;
  const fullAddress = `${venue.name}, ${venue.addressLines.join(', ')}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently
    }
  };

  return (
    <section id="venue" className="relative z-10 px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#9c783b] uppercase sm:text-xs">
            {venue.eyebrow}
          </p>
          <h2 className="font-serif-luxury mt-2 text-3xl font-bold text-[#252940] sm:text-5xl">
            {venue.heading}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="glass-luxury mt-8 overflow-hidden rounded-[2rem] p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 md:grid-cols-[1.35fr_0.9fr]">
            {/* Venue details */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              {/* Animated location pin */}
              <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#c9a25e]/40 bg-gradient-to-br from-[#fffdf9] to-[#f3e3c3] shadow-sm">
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [1, 1.45, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-2xl border border-[#c9a25e]"
                  />
                )}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [-2, 3, -2] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <MapPin className="h-6 w-6 text-[#9c783b]" aria-hidden="true" />
                </motion.div>
              </div>

              <h3 className="font-serif-luxury text-2xl font-bold text-[#252940] sm:text-3xl">
                {venue.name}
              </h3>

              <address className="mt-2 not-italic space-y-0.5 text-sm leading-relaxed text-[#6b5e53] sm:text-base">
                {venue.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>

              {/* Event schedule badges */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c9a25e]/35 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#252940]">
                  <Calendar className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                  <span>
                    {poster.dayOfWeek}, {poster.dayNumber} {poster.month} {eventYear}
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c9a25e]/35 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#252940]">
                  <Clock className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                  <span>{poster.time}</span>
                </span>
              </div>

              {/* Action buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9c783b] via-[#c9a25e] to-[#9c783b] px-5 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[0_14px_30px_-8px_rgba(156,120,59,0.5)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e]"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{venue.directionsLabel}</span>
                </a>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c9a25e]/45 bg-white/85 px-4 py-3 text-xs font-semibold tracking-wide text-[#252940] transition-colors hover:border-[#c9a25e] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e]"
                >
                  <span>{venue.mapsButtonLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c9a25e]/30 bg-[#faf6f0]/90 px-4 py-3 text-xs font-semibold text-[#6b5e53] transition-colors hover:text-[#252940] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Scannable QR Code card */}
            <div className="flex flex-col items-center justify-center rounded-3xl border border-[#c9a25e]/30 bg-gradient-to-b from-white/85 to-[#faf2e3]/85 p-6 text-center">
              <LocationQRCode
                url={googleMapsUrl}
                caption={poster.qrCaption}
                size={148}
              />
              <p className="mt-3 max-w-[210px] text-xs leading-relaxed text-[#6b5e53]">
                Point your phone camera at the QR code to open exact venue directions.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
