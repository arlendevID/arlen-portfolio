import { useState, useEffect } from 'react';
import {
  Github,
  ArrowUpRight,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Car,
  Compass,
  MapPin,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { fadeRiseVariants, viewportOnce, MOTION_EASE } from '../utils/motion';

function TragatransFallbackIllustration() {
  const services = [
    { title: 'Sewa Mobil Yogyakarta', detail: 'Unit keluarga & perjalanan rombongan' },
    { title: 'Paket Wisata Harian', detail: 'Rute destinasi budaya & alam Jogja' },
  ];

  return (
    <div
      role="img"
      aria-label="Ilustrasi antarmuka website TRAGAtrans menampilkan informasi sewa mobil dan paket wisata Yogyakarta"
      className="flex w-full flex-col gap-3 rounded-[10px] border border-[#303844] bg-[#101318] p-4 sm:p-6 select-none"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#303844] pb-3">
        <span className="font-mono text-[12px] font-medium text-[#F3F5F7]">
          TRAGAtrans Jogja · Web Interface
        </span>
        <span className="font-mono text-[11px] text-[#788392]">
          Ilustrasi antarmuka proyek
        </span>
      </div>

      <div className="rounded-[10px] border border-[#303844] bg-[#F5F5F2] p-4 sm:p-5 text-[#252A30]">
        <div className="flex items-center justify-between gap-2 border-b border-[#252A30]/10 pb-3">
          <span className="font-mono text-[12px] font-semibold text-[#252A30]">
            TRAGAtrans
          </span>
          <div className="flex items-center gap-1 text-[11px] text-[#606B76]">
            <MapPin size={13} strokeWidth={1.5} className="text-[#075985]" />
            <span>Yogyakarta</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-6">
            <p className="font-mono text-[11px] text-[#075985]">
              Transportasi &amp; Perjalanan Wisata
            </p>
            <p className="mt-1.5 text-[15px] font-medium leading-[1.35] text-[#252A30]">
              Informasi sewa mobil dan paket wisata di Yogyakarta
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:col-span-6">
            {services.map((srv, index) => (
              <div
                key={srv.title}
                className="flex items-start gap-2.5 rounded-[8px] border border-[#252A30]/10 bg-[#FFFFFF] p-3"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#ECEEEB] text-[#075985]">
                  {index === 0 ? (
                    <Car size={14} strokeWidth={1.5} />
                  ) : (
                    <Compass size={14} strokeWidth={1.5} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-[#252A30]">{srv.title}</p>
                  <p className="text-[11px] text-[#606B76]">{srv.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScreenshotModal({ items, activeIndex, projectName, onClose, onSelectIndex }) {
  const shouldReduceMotion = useReducedMotion();
  const currentItem = items[activeIndex];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (!currentItem) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau layar ${currentItem.label} pada proyek ${projectName}`}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.16, ease: MOTION_EASE }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101318]/90 p-4 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-[920px] flex-col rounded-[14px] border border-[#303844] bg-[#171C23] p-4 sm:p-5 shadow-[0_16px_48px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#303844] pb-3">
          <div className="min-w-0">
            <p className="font-mono text-[12px] text-[#788392] tabular-nums">
              {projectName} · {activeIndex + 1} / {items.length}
            </p>
            <h4 className="truncate text-[15px] font-medium text-[#F3F5F7]">
              {currentItem.label}
            </h4>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Screenshot sebelumnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#303844] bg-[#1D242E] text-[#A9B2BE] transition-colors duration-150 hover:border-[#38BDF8]/50 hover:text-[#F3F5F7]"
                >
                  <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                  aria-label="Screenshot berikutnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#303844] bg-[#1D242E] text-[#A9B2BE] transition-colors duration-150 hover:border-[#38BDF8]/50 hover:text-[#F3F5F7]"
                >
                  <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau screenshot"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#303844] bg-[#1D242E] text-[#F3F5F7] transition-colors duration-150 hover:border-[#38BDF8]/50 hover:bg-[#101318]"
            >
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[10px] border border-[#303844] bg-[#101318] p-3 sm:p-4">
          <img
            src={currentItem.src}
            alt={currentItem.alt}
            className="max-h-[72vh] w-auto max-w-full rounded-[6px] object-contain"
          />
        </div>
      </div>
    </motion.div>
  );
}

function QuizifyMultiPhoneShowcase({ screenshots, caption, onOpenModal }) {
  return (
    <div className="rounded-[12px] border border-[#303844] bg-[#101318] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#303844] pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" />
          <span className="font-mono text-[12px] text-[#A9B2BE]">
            {caption}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#788392]">
          Klik layar untuk memperbesar
        </span>
      </div>

      {/* Landscape showcase holding 6 smartphone mockups side-by-side on desktop */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-3.5">
        {screenshots.map((shot, idx) => (
          <figure key={shot.id} className="flex flex-col">
            <button
              type="button"
              onClick={() => onOpenModal(idx)}
              aria-label={`Perbesar screenshot ${shot.label}`}
              className="group/phone relative flex flex-col rounded-[14px] border border-[#303844] bg-[#171C23] p-1.5 text-left shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-colors duration-150 hover:border-[#38BDF8]/60"
            >
              {/* Subtle smartphone top speaker bar */}
              <div className="mb-1.5 flex items-center justify-center pt-0.5" aria-hidden="true">
                <span className="h-1 w-7 rounded-full bg-[#303844]" />
              </div>

              {/* Screen area matched to app light canvas (#F7F8FE) with object-contain so zero portrait pixels are cropped */}
              <div className="relative flex aspect-[9/19] w-full items-center justify-center overflow-hidden rounded-[9px] border border-[#303844]/50 bg-[#F7F8FE]">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 bottom-1.5 flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#101318]/80 text-[#F3F5F7] opacity-0 transition-opacity duration-150 group-hover/phone:opacity-100"
                >
                  <Maximize2 size={12} strokeWidth={1.5} />
                </span>
              </div>
            </button>

            <figcaption className="mt-2.5 flex items-baseline gap-1.5 px-0.5">
              <span className="font-mono text-[11px] font-medium text-[#38BDF8] tabular-nums">
                {shot.number}
              </span>
              <span className="truncate text-[12px] font-medium text-[#F3F5F7]">
                {shot.label}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function TragatransWebShowcase({ webScreenshots, caption, onOpenModal }) {
  const [desktopError, setDesktopError] = useState(false);
  const [mobileError, setMobileError] = useState(false);

  if (!webScreenshots || (desktopError && mobileError)) {
    return <TragatransFallbackIllustration />;
  }

  return (
    <div className="rounded-[12px] border border-[#303844] bg-[#101318] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#303844] pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" />
          <span className="font-mono text-[12px] text-[#A9B2BE]">
            {caption}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#788392]">
          Klik layar untuk memperbesar
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        {/* Desktop Browser Mockup */}
        {!desktopError && (
          <figure className="flex flex-col lg:col-span-9">
            <button
              type="button"
              onClick={() => onOpenModal(0)}
              aria-label={`Perbesar ${webScreenshots.desktop.label} TRAGAtrans`}
              className="group/browser relative overflow-hidden rounded-[12px] border border-[#303844] bg-[#171C23] text-left shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-colors duration-150 hover:border-[#38BDF8]/60"
            >
              {/* Browser top bar */}
              <div className="flex items-center justify-between gap-3 border-b border-[#303844] bg-[#171C23] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#303844]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#303844]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#303844]" />
                </div>
                <div className="flex h-6 max-w-[260px] flex-1 items-center justify-center rounded-[5px] border border-[#303844] bg-[#101318] px-3 font-mono text-[11px] text-[#A9B2BE]">
                  <span className="truncate">{webScreenshots.domain}</span>
                </div>
                <span className="w-8" aria-hidden="true" />
              </div>

              <div className="relative bg-[#FFFFFF]">
                <img
                  src={webScreenshots.desktop.src}
                  alt={webScreenshots.desktop.alt}
                  loading="lazy"
                  onError={() => setDesktopError(true)}
                  className="block h-auto w-full object-contain"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#101318]/80 text-[#F3F5F7] opacity-0 transition-opacity duration-150 group-hover/browser:opacity-100"
                >
                  <Maximize2 size={14} strokeWidth={1.5} />
                </span>
              </div>
            </button>

            <figcaption className="mt-2.5 flex items-baseline gap-2 px-0.5">
              <span className="font-mono text-[11px] font-medium text-[#38BDF8] tabular-nums">
                01
              </span>
              <span className="text-[12px] font-medium text-[#F3F5F7]">
                {webScreenshots.desktop.label}
              </span>
              <span className="font-mono text-[11px] text-[#788392]">
                · 1440px
              </span>
            </figcaption>
          </figure>
        )}

        {/* Mobile Smartphone Mockup */}
        {!mobileError && (
          <figure className="mx-auto flex w-full max-w-[220px] flex-col lg:col-span-3 lg:max-w-none">
            <button
              type="button"
              onClick={() => onOpenModal(desktopError ? 0 : 1)}
              aria-label={`Perbesar ${webScreenshots.mobile.label} TRAGAtrans`}
              className="group/mobile relative flex flex-col rounded-[16px] border border-[#303844] bg-[#171C23] p-2 text-left shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-colors duration-150 hover:border-[#38BDF8]/60"
            >
              <div className="mb-1.5 flex items-center justify-center pt-0.5" aria-hidden="true">
                <span className="h-1 w-8 rounded-full bg-[#303844]" />
              </div>

              <div className="relative flex aspect-[458/1024] w-full items-center justify-center overflow-hidden rounded-[10px] border border-[#303844]/50 bg-[#FFFFFF]">
                <img
                  src={webScreenshots.mobile.src}
                  alt={webScreenshots.mobile.alt}
                  loading="lazy"
                  onError={() => setMobileError(true)}
                  className="h-full w-full object-contain"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 bottom-2 flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#101318]/80 text-[#F3F5F7] opacity-0 transition-opacity duration-150 group-hover/mobile:opacity-100"
                >
                  <Maximize2 size={12} strokeWidth={1.5} />
                </span>
              </div>
            </button>

            <figcaption className="mt-2.5 flex items-baseline gap-2 px-0.5">
              <span className="font-mono text-[11px] font-medium text-[#38BDF8] tabular-nums">
                02
              </span>
              <span className="text-[12px] font-medium text-[#F3F5F7]">
                {webScreenshots.mobile.label}
              </span>
              <span className="font-mono text-[11px] text-[#788392]">
                · 390px
              </span>
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [modalIndex, setModalIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const modalItems =
    project.showcaseType === 'mobile-multi'
      ? project.screenshots || []
      : project.webScreenshots
        ? [project.webScreenshots.desktop, project.webScreenshots.mobile].filter(Boolean)
        : [];

  return (
    <>
      <motion.article
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeRiseVariants}
        className="rounded-[16px] border border-[#303844] bg-[#1D242E] p-5 sm:p-8 transition-colors duration-200 hover:border-[#3E4958]"
      >
        {/* Case Study Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] tabular-nums">
              <span className="font-medium text-[#38BDF8]">{project.index}</span>
              <span className="text-[#788392]">/</span>
              <span className="text-[#A9B2BE]">{project.category}</span>
            </div>
            <h3 className="mt-2 text-[24px] sm:text-[30px] font-medium leading-[1.18] tracking-[-0.02em] text-[#F3F5F7]">
              {project.name}
            </h3>
          </div>

          <div className="flex items-center gap-2 font-mono text-[12px] text-[#A9B2BE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            <span>Status: {project.status}</span>
          </div>
        </div>

        {/* Authentic Product Visual Showcase */}
        <div className="mt-6">
          {project.showcaseType === 'mobile-multi' ? (
            <QuizifyMultiPhoneShowcase
              screenshots={project.screenshots}
              caption={project.showcaseCaption}
              onOpenModal={(idx) => setModalIndex(idx)}
            />
          ) : (
            <TragatransWebShowcase
              webScreenshots={project.webScreenshots}
              caption={project.showcaseCaption}
              onOpenModal={(idx) => setModalIndex(idx)}
            />
          )}
        </div>

        {/* Case Study Structured Breakdown */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#303844] pt-7 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Project Overview & My Contribution */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div>
              <h4 className="font-mono text-[12px] font-medium text-[#38BDF8]">
                Project Overview
              </h4>
              <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.68] text-[#A9B2BE]">
                {project.overview}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[12px] font-medium text-[#38BDF8]">
                My Contribution
              </h4>
              <ul className="mt-3 flex flex-col gap-2.5">
                {project.contributions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[14px] leading-[1.62] text-[#F3F5F7]/90"
                  >
                    <span
                      className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Main Features, Technology Stack, Project Links */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="flex flex-col gap-6">
              <div>
                <h4 className="font-mono text-[12px] font-medium text-[#788392]">
                  Main Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[13px] sm:text-[14px] leading-[1.5] text-[#F3F5F7]"
                    >
                      <CheckCircle2
                        size={16}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[12px] font-medium text-[#788392]">
                  Technology Stack
                </h4>
                <ul
                  className="mt-2.5 flex flex-wrap gap-2"
                  aria-label={`Teknologi proyek ${project.name}`}
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex h-7 items-center rounded-[6px] border border-[#303844] bg-[#171C23] px-2.5 font-mono text-[12px] text-[#F3F5F7]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Project Links CTAs */}
            <div className="border-t border-[#303844] pt-5">
              <p className="mb-3 font-mono text-[12px] font-medium text-[#788392]">
                Project Links
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#F3F5F7] px-4 text-[14px] font-medium text-[#101318] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-[background-color,transform] duration-150 hover:bg-[#E2E7EC] active:scale-[0.98]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2.5 rounded-[8px] border border-[#303844] bg-[#171C23] px-4 text-[14px] font-medium text-[#F3F5F7] transition-[background-color,border-color,transform] duration-150 hover:border-[#38BDF8]/60 hover:bg-[#101318] active:scale-[0.98]"
                >
                  <Github
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#A9B2BE]"
                    aria-hidden="true"
                  />
                  <span>View Source Code</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#788392]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {modalIndex !== null && (
          <ScreenshotModal
            items={modalItems}
            activeIndex={modalIndex}
            projectName={project.name}
            onClose={() => setModalIndex(null)}
            onSelectIndex={(idx) => setModalIndex(idx)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
