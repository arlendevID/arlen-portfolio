import { motion, useReducedMotion } from 'motion/react';
import { fadeRiseVariants, viewportOnce } from '../utils/motion';

export default function ExperienceItem({ item, isLast = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeRiseVariants}
      className="relative grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8"
    >
      <div className="md:col-span-4 md:pt-0.5">
        <div className="flex items-center gap-3 font-mono text-[12px] text-[#606B76] tabular-nums">
          <span className="text-[#075985] font-medium">{item.index}</span>
          <span className="text-[#606B76]/50">/</span>
          <span>{item.type}</span>
        </div>
        <p className="mt-1.5 font-mono text-[13px] text-[#252A30] tabular-nums">
          {item.period}
        </p>
      </div>

      <div
        className={`relative pl-6 md:col-span-8 md:pl-8 ${
          !isLast ? 'pb-10 md:pb-12' : 'pb-2'
        }`}
      >
        <div
          className="absolute top-2 bottom-0 left-0 w-px bg-[#252A30]/12"
          aria-hidden="true"
        />
        <div
          className="absolute top-2 -left-[4px] h-[9px] w-[9px] rounded-full border-2 border-[#075985] bg-[#F5F5F2]"
          aria-hidden="true"
        />

        <div className="rounded-[12px] border border-[#252A30]/10 bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-[18px] font-medium text-[#252A30]">
              {item.role}
            </h3>
            <span className="text-[14px] font-medium text-[#075985]">
              {item.organization}
            </span>
          </div>

          <ul className="mt-4 flex flex-col gap-2.5">
            {item.highlights.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#606B76]"
              >
                <span
                  className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#606B76]/60"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}
