import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';
import { INVITATION_CONFIG, type GalleryPhoto } from '../config/invitationConfig';

type FilterCategory = 'all' | GalleryPhoto['category'];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Memories' },
  { id: 'bhavish', label: 'Bhavish' },
  { id: 'family', label: 'Family' },
  { id: 'parents', label: 'Parents' },
  { id: 'milestone', label: 'Milestones' },
];

export const FamilyGallery: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const { gallery, portraits } = INVITATION_CONFIG;
  const filteredPhotos =
    activeFilter === 'all'
      ? gallery.photos
      : gallery.photos.filter((p) => p.category === activeFilter);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    if (!carouselRef.current) return;
    const width = carouselRef.current.clientWidth;
    carouselRef.current.scrollBy({
      left: direction === 'next' ? width * 0.82 : -width * 0.82,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const navigateLightbox = (dir: -1 | 1) => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex + dir + filteredPhotos.length) % filteredPhotos.length,
    );
  };

  const circularHighlights = [
    portraits.swetha,
    portraits.bhavish,
    portraits.arunkumar,
  ];

  return (
    <section id="gallery" className="relative z-10 px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9a25e]/35 bg-white/75 px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-[#9c783b] uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#c9a25e]" aria-hidden="true" />
            <span>{gallery.eyebrow}</span>
          </div>
          <h2 className="font-serif-luxury mt-3 text-3xl font-bold text-[#252940] sm:text-5xl">
            {gallery.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#6b5e53] sm:text-base">
            {gallery.description}
          </p>
        </motion.div>

        {/* Circular portrait highlights */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {circularHighlights.map((person, idx) => {
            const isCenter = idx === 1;
            return (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.04 }}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={`rounded-full p-1.5 bg-gradient-to-br from-[#e7cfa0] via-[#fffdf9] to-[#c9a25e] shadow-[0_18px_38px_-12px_rgba(156,120,59,0.35)] ${
                    isCenter ? 'h-28 w-28 sm:h-32 sm:w-32' : 'h-24 w-24 sm:h-28 sm:w-28'
                  }`}
                >
                  <img
                    src={person.image}
                    alt={person.alt}
                    className="h-full w-full rounded-full object-cover object-top ring-2 ring-white/95"
                    loading="lazy"
                  />
                </div>
                <p className="font-serif-luxury mt-2.5 text-lg font-bold text-[#252940]">
                  {person.name}
                </p>
                <p className="text-[11px] font-medium tracking-wider text-[#9c783b] uppercase">
                  {person.role}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Category filters */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter family memories"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e] ${
                  active
                    ? 'bg-gradient-to-r from-[#9c783b] to-[#c9a25e] text-white shadow-md'
                    : 'glass-luxury text-[#6b5e53] hover:text-[#252940]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Mobile swipeable carousel controls */}
        <div className="mt-6 flex items-center justify-between md:hidden">
          <span className="text-xs font-medium tracking-wider text-[#6b5e53] uppercase">
            Swipe memories →
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('prev')}
              aria-label="Previous memory"
              className="glass-luxury flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#252940]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              aria-label="Next memory"
              className="glass-luxury flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#252940]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile swipeable track + Desktop floating glass cards grid */}
        <div
          ref={carouselRef}
          className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:mt-8 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-3"
        >
          {filteredPhotos.map((photo, index) => (
            <motion.article
              key={photo.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={prefersReducedMotion ? undefined : { y: -8 }}
              className="glass-luxury group relative w-[82%] shrink-0 snap-center overflow-hidden rounded-3xl p-3 transition-shadow hover:shadow-[0_24px_50px_-14px_rgba(156,120,59,0.28)] sm:w-[65%] md:w-auto"
            >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#c9a25e]/30 bg-[#f5ede1]">
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    style={{ objectPosition: photo.objectPosition ?? 'center' }}
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                      photo.id === 'first-tooth-milestone'
                        ? 'bg-[#104736] object-contain'
                        : 'object-cover'
                    }`}
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252940]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <div className="px-2 pt-3 pb-1.5">
                  <h3 className="font-serif-luxury text-xl font-bold text-[#252940]">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium tracking-wide text-[#6b5e53]">
                    {photo.subtitle}
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selectedIndex !== null && filteredPhotos[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252940]/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={filteredPhotos[selectedIndex].title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#c9a25e]/50 bg-[#fffdf9] p-3 shadow-2xl sm:p-5"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo"
                className="absolute top-5 right-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#252940] shadow-md transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative overflow-hidden rounded-2xl bg-[#faf6f0]">
                <img
                  src={filteredPhotos[selectedIndex].image}
                  alt={filteredPhotos[selectedIndex].alt}
                  className="max-h-[72vh] w-full object-contain"
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(-1)}
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer rounded-full bg-white/85 p-2 text-[#252940] shadow-md transition-transform hover:scale-105"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(1)}
                      aria-label="Next photo"
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full bg-white/85 p-2 text-[#252940] shadow-md transition-transform hover:scale-105"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-2 pt-3 text-center">
                <h3 className="font-serif-luxury text-2xl font-bold text-[#252940]">
                  {filteredPhotos[selectedIndex].title}
                </h3>
                <p className="text-sm text-[#6b5e53]">
                  {filteredPhotos[selectedIndex].subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
