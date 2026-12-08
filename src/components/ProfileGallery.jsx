import { useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MOTION_EASE } from '../utils/motion';

export default function ProfileGallery({
  images = [],
  ownerName = 'Arlen Prima Dinova',
  fallbackRole = 'Fullstack Developer',
  intervalMs = 5000,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [failedSrcs, setFailedSrcs] = useState(() => new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [interactionTick, setInteractionTick] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  const validSlides = useMemo(
    () => images.filter((item) => item?.src && !failedSrcs.has(item.src)),
    [images, failedSrcs]
  );

  const totalSlides = validSlides.length;
  const hasMultiple = totalSlides > 1;
  const safeIndex = totalSlides > 0 ? currentIndex % totalSlides : 0;
  const currentSlide = validSlides[safeIndex] || null;

  // Keep index in bounds if slide list changes
  useEffect(() => {
    if (totalSlides > 0 && currentIndex >= totalSlides) {
      setCurrentIndex(0);
    }
  }, [currentIndex, totalSlides]);

  // Monitor document visibility so timer never runs in background tabs
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Preload the immediate next slide so transitions never show a blank frame
  useEffect(() => {
    if (!hasMultiple) return;
    const nextSlide = validSlides[(safeIndex + 1) % totalSlides];
    if (!nextSlide?.src) return;

    const preloader = new Image();
    preloader.src = nextSlide.src;
  }, [hasMultiple, safeIndex, totalSlides, validSlides]);

  const goToNext = useCallback(() => {
    if (!hasMultiple) return;
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setInteractionTick((tick) => tick + 1);
  }, [hasMultiple, totalSlides]);

  const goToPrev = useCallback(() => {
    if (!hasMultiple) return;
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setInteractionTick((tick) => tick + 1);
  }, [hasMultiple, totalSlides]);

  const goToSlide = useCallback(
    (index) => {
      if (!hasMultiple || index === safeIndex) return;
      setCurrentIndex(index);
      setInteractionTick((tick) => tick + 1);
    },
    [hasMultiple, safeIndex]
  );

  // Automatic slide every 5000ms; pauses on hover, keyboard focus, hidden tab, or reduced motion
  const isPaused = isHovered || hasFocus || isTabHidden || Boolean(shouldReduceMotion);

  useEffect(() => {
    if (!hasMultiple || isPaused) return undefined;

    const timerId = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, intervalMs);

    return () => {
      window.clearInterval(timerId);
    };
  }, [hasMultiple, isPaused, intervalMs, totalSlides, interactionTick]);

  const handleImageError = (src) => {
    setFailedSrcs((prev) => {
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  const handleKeyDown = (event) => {
    if (!hasMultiple) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    }
  };

  const handleBlurCapture = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setHasFocus(false);
    }
  };

  const formattedCurrent = String(safeIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <div
      role={hasMultiple ? 'region' : undefined}
      aria-roledescription={hasMultiple ? 'carousel' : undefined}
      aria-label={hasMultiple ? `Galeri foto ${ownerName}` : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={handleBlurCapture}
      onKeyDown={handleKeyDown}
      className="rounded-[16px] border border-[#303844] bg-[#171C23] p-3 shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
    >
      {/* Fixed 4:5 Portrait Frame */}
      <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[10px] border border-[#303844]/80 bg-[#1D242E]">
        {currentSlide ? (
          <AnimatePresence initial={false}>
            <motion.img
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.alt || `Foto profil ${ownerName}`}
              loading={safeIndex === 0 ? 'eager' : 'lazy'}
              fetchPriority={safeIndex === 0 ? 'high' : 'auto'}
              decoding="async"
              onError={() => handleImageError(currentSlide.src)}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                ease: MOTION_EASE,
              }}
              style={{
                objectPosition: currentSlide.objectPosition || 'center center',
              }}
              className="absolute inset-0 h-full w-full object-cover select-none"
            />
          </AnimatePresence>
        ) : (
          <div
            role="img"
            aria-label={`Foto profil ${ownerName}`}
            className="flex h-full w-full flex-col items-center justify-center bg-[#1D242E] p-8 text-center"
          >
            <span className="font-mono text-[40px] font-medium tracking-[-0.02em] text-[#F3F5F7]">
              APD
            </span>
            <span className="mt-2 font-mono text-[12px] text-[#788392]">
              {ownerName}
            </span>
          </div>
        )}

        {/* Previous / Next Controls — rendered only when 2+ photos are available */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Foto sebelumnya"
              className="absolute top-1/2 left-2.5 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[8px] border border-[#303844] bg-[#101318]/80 text-[#F3F5F7] transition-[background-color,border-color,opacity,transform] duration-150 hover:border-[#38BDF8]/60 hover:bg-[#101318] focus-visible:opacity-100 active:scale-[0.96] lg:opacity-85 lg:group-hover:opacity-100"
            >
              <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Foto berikutnya"
              className="absolute top-1/2 right-2.5 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[8px] border border-[#303844] bg-[#101318]/80 text-[#F3F5F7] transition-[background-color,border-color,opacity,transform] duration-150 hover:border-[#38BDF8]/60 hover:bg-[#101318] focus-visible:opacity-100 active:scale-[0.96] lg:opacity-85 lg:group-hover:opacity-100"
            >
              <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Portrait Frame Footer: Owner Label, Pagination Dots, and Mono Counter */}
      <div className="mt-3 flex items-center justify-between gap-2 px-1 font-mono text-[11px] sm:text-[12px] text-[#788392]">
        <span className="truncate text-[#A9B2BE]">{ownerName}</span>

        {hasMultiple ? (
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Pilih slide foto profil"
              className="flex items-center"
            >
              {validSlides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Tampilkan foto ${idx + 1} dari ${totalSlides}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="inline-flex h-6 items-center justify-center px-1"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-[background-color,transform] duration-150 ${
                        isActive
                          ? 'w-3.5 bg-[#38BDF8]'
                          : 'w-1.5 bg-[#303844] hover:bg-[#788392]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span
              aria-live="polite"
              aria-atomic="true"
              className="tabular-nums text-[#788392]"
            >
              <span className="text-[#F3F5F7]">{formattedCurrent}</span>
              <span> / {formattedTotal}</span>
            </span>
          </div>
        ) : (
          <span className="shrink-0">{fallbackRole}</span>
        )}
      </div>
    </div>
  );
}
