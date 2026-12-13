import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Camera, MapPin, Heart } from 'lucide-react';
import { INVITATION_CONFIG } from './config/invitationConfig';
import { BackgroundParticles } from './components/BackgroundParticles';
import { MusicControl } from './components/MusicControl';
import { WelcomeScreen } from './components/WelcomeScreen';
import { InvitationReveal } from './components/InvitationReveal';
import { FamilyGallery } from './components/FamilyGallery';
import { VenueSection } from './components/VenueSection';
import { ClosingSection } from './components/ClosingSection';
import { ConfettiBurst } from './components/ConfettiBurst';

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [revealCount, setRevealCount] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isMusicWanted, setIsMusicWanted] = useState(true);

  const tryPlayAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      audio.volume = 0.35;
      audio.muted = false;
      if (audio.paused) {
        await audio.play();
      }
      setIsPlaying(true);
      setIsMuted(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  // Attempt autoplay when page loads; if blocked by browser policy, start on first user gesture
  useEffect(() => {
    if (!isMusicWanted) return;

    let cancelled = false;
    const attemptInitialPlay = async () => {
      const started = await tryPlayAudio();
      if (started || cancelled) return;

      const resumeOnFirstInteraction = async (event: Event) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest('[data-music-control="true"]')) return;
        if (!isMusicWanted || cancelled) return;
        const ok = await tryPlayAudio();
        if (ok) {
          window.removeEventListener('pointerdown', resumeOnFirstInteraction);
          window.removeEventListener('touchstart', resumeOnFirstInteraction);
          window.removeEventListener('keydown', resumeOnFirstInteraction);
        }
      };

      window.addEventListener('pointerdown', resumeOnFirstInteraction, { passive: true });
      window.addEventListener('touchstart', resumeOnFirstInteraction, { passive: true });
      window.addEventListener('keydown', resumeOnFirstInteraction);

      return () => {
        window.removeEventListener('pointerdown', resumeOnFirstInteraction);
        window.removeEventListener('touchstart', resumeOnFirstInteraction);
        window.removeEventListener('keydown', resumeOnFirstInteraction);
      };
    };

    let cleanupListeners: (() => void) | undefined;
    void attemptInitialPlay().then((cleanup) => {
      cleanupListeners = cleanup;
    });

    return () => {
      cancelled = true;
      cleanupListeners?.();
    };
  }, [isMusicWanted, tryPlayAudio]);

  const handleToggleMusic = async (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    const currentlyAudible = isPlaying && !isMuted;
    if (currentlyAudible) {
      setIsMusicWanted(false);
      setIsMuted(true);
      audio.muted = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      setIsMusicWanted(true);
      setIsMuted(false);
      await tryPlayAudio();
    }
  };

  const handleOpenInvitation = () => {
    setIsRevealed(true);
    setRevealCount((c) => c + 1);
    setConfettiKey((k) => k + 1);

    if (isMusicWanted) {
      void tryPlayAudio();
    }

    window.setTimeout(() => {
      document
        .getElementById('invitation')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleReplayReveal = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-[#252940]">
        <audio
          ref={audioRef}
          src={INVITATION_CONFIG.audio.src}
          autoPlay
          loop
          preload="auto"
        />

        <BackgroundParticles />
        <ConfettiBurst triggerKey={confettiKey} />

        <MusicControl
          isPlaying={isPlaying}
          isMuted={isMuted}
          isMusicWanted={isMusicWanted}
          onToggle={handleToggleMusic}
        />

        <main>
          <WelcomeScreen
            onOpenInvitation={handleOpenInvitation}
            isRevealed={isRevealed}
          />

          <AnimatePresence>
            {isRevealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <InvitationReveal revealCount={revealCount} />
                <FamilyGallery />
                <VenueSection />
                <ClosingSection onReplayReveal={handleReplayReveal} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {isRevealed && (
            <motion.nav
              aria-label="Invitation sections"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="glass-luxury fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full px-2 py-1.5 sm:gap-2 sm:px-3"
            >
              <a
                href="#invitation"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#252940] uppercase transition-colors hover:bg-[#c9a25e]/15"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                <span>Invite</span>
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#252940] uppercase transition-colors hover:bg-[#c9a25e]/15"
              >
                <Camera className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                <span>Memories</span>
              </a>
              <a
                href="#venue"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#252940] uppercase transition-colors hover:bg-[#c9a25e]/15"
              >
                <MapPin className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                <span>Venue</span>
              </a>
              <a
                href="#closing"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#252940] uppercase transition-colors hover:bg-[#c9a25e]/15"
              >
                <Heart className="h-3.5 w-3.5 text-[#9c783b]" aria-hidden="true" />
                <span className="hidden sm:inline">Wishes</span>
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}