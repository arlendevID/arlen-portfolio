import { useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Calendar,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  fadeRiseVariants,
  staggerContainerVariants,
  MOTION_EASE,
} from '../utils/motion';

export default function Hero({ hero, contact }) {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="beranda"
      data-theme="dark"
      className="border-b border-[#303844] bg-[#101318] text-[#F3F5F7]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-12 sm:px-8 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Text Column (~58% -> 7 of 12 cols on lg) */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            variants={staggerContainerVariants}
            className="lg:col-span-7"
          >
            <motion.p
              variants={fadeRiseVariants}
              className="font-mono text-[12px] sm:text-[13px] text-[#38BDF8]"
            >
              {hero.eyebrow}
            </motion.p>

            <motion.h1
              variants={fadeRiseVariants}
              className="mt-3 text-[36px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F5F7]"
            >
              {hero.name}
            </motion.h1>

            <motion.p
              variants={fadeRiseVariants}
              className="mt-3 text-[20px] sm:text-[24px] font-normal leading-[1.35] tracking-[-0.01em] text-[#A9B2BE]"
            >
              {hero.headline}
            </motion.p>

            <motion.p
              variants={fadeRiseVariants}
              className="mt-5 max-w-[60ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#A9B2BE]"
            >
              {hero.description}
            </motion.p>

            {/* Availability & Location Meta */}
            <motion.div
              variants={fadeRiseVariants}
              className="mt-6 rounded-[12px] border border-[#303844] bg-[#171C23] p-4 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#1D242E] text-[#38BDF8]">
                  <Calendar size={15} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="text-[13px] sm:text-[14px] leading-[1.55] text-[#F3F5F7]">
                  {hero.availability}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-3 border-t border-[#303844] pt-3 text-[13px] text-[#A9B2BE]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[#788392]">
                  <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>{hero.location}</span>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={fadeRiseVariants}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={hero.ctaPrimary.href}
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#F3F5F7] px-5 text-[14px] font-medium text-[#101318] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-[background-color,transform] duration-150 hover:bg-[#E2E7EC] active:scale-[0.98]"
              >
                <span>{hero.ctaPrimary.label}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>

              {hero.cvAvailable && hero.ctaSecondary?.href && (
                <a
                  href={hero.ctaSecondary.href}
                  download="CV_Arlen_Prima_Dinova.pdf"
                  className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#303844] bg-[#171C23] px-5 text-[14px] font-medium text-[#F3F5F7] transition-[background-color,border-color,transform] duration-150 hover:border-[#38BDF8]/50 hover:bg-[#1D242E] active:scale-[0.98]"
                >
                  <Download size={16} strokeWidth={1.5} className="text-[#A9B2BE]" aria-hidden="true" />
                  <span>{hero.ctaSecondary.label}</span>
                </a>
              )}
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeRiseVariants}
              className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#303844] pt-6"
            >
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] text-[#A9B2BE] transition-colors duration-150 hover:text-[#F3F5F7]"
              >
                <Github size={16} strokeWidth={1.5} className="text-[#788392]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] text-[#A9B2BE] transition-colors duration-150 hover:text-[#F3F5F7]"
              >
                <Linkedin size={16} strokeWidth={1.5} className="text-[#788392]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-[13px] text-[#A9B2BE] transition-colors duration-150 hover:text-[#F3F5F7]"
              >
                <Mail size={16} strokeWidth={1.5} className="text-[#788392]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Portrait Column (~42% -> 5 of 12 cols on lg, placed after CTA on mobile) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: MOTION_EASE }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-[400px] lg:max-w-[440px]">
              <div className="rounded-[16px] border border-[#303844] bg-[#171C23] p-3 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] border border-[#303844]/80 bg-[#1D242E]">
                  {!imageError ? (
                    <img
                      src={hero.profileImage}
                      alt={hero.profileAlt}
                      width="576"
                      height="1024"
                      fetchPriority="high"
                      onError={() => setImageError(true)}
                      className="h-full w-full scale-[1.12] object-cover object-[64%_68%] origin-[64%_50%]"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={hero.profileAlt}
                      className="flex h-full w-full flex-col items-center justify-center bg-[#1D242E] p-8 text-center"
                    >
                      <span className="font-mono text-[40px] font-medium tracking-[-0.02em] text-[#F3F5F7]">
                        APD
                      </span>
                      <span className="mt-2 font-mono text-[12px] text-[#788392]">
                        {hero.name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between px-1 font-mono text-[12px] text-[#788392]">
                  <span className="text-[#A9B2BE]">{hero.name}</span>
                  <span>Fullstack Developer</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
