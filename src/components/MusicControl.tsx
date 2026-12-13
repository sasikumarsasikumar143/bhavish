import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

interface MusicControlProps {
  isPlaying: boolean;
  isMuted: boolean;
  isMusicWanted: boolean;
  onToggle: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const MusicControl: React.FC<MusicControlProps> = ({
  isPlaying,
  isMuted,
  isMusicWanted,
  onToggle,
}) => {
  const active = isPlaying && !isMuted;

  const label = active
    ? 'Music On'
    : isMusicWanted
      ? 'Tap for Music'
      : 'Music Off';

  return (
    <motion.button
      type="button"
      data-music-control="true"
      onClick={onToggle}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      aria-label={active ? 'Turn off background music' : 'Turn on background music'}
      aria-pressed={active}
      className="glass-luxury fixed top-4 right-4 z-50 flex cursor-pointer items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-medium tracking-wide text-[#252940] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e] sm:top-6 sm:right-6 sm:px-4 sm:py-2.5"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#e7cfa0] to-[#c9a25e] text-white shadow-sm">
        {active ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      </span>

      <span className="hidden sm:inline">{label}</span>

      {active && (
        <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
          {[0, 1, 2].map((bar) => (
            <motion.span
              key={bar}
              className="w-0.5 rounded-full bg-[#c9a25e]"
              animate={{ height: ['35%', '100%', '45%'] }}
              transition={{
                duration: 0.8 + bar * 0.15,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: bar * 0.12,
              }}
            />
          ))}
        </span>
      )}
    </motion.button>
  );
};