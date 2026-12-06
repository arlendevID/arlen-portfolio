import { motion, useReducedMotion } from 'motion/react';
import { fadeRiseVariants, viewportOnce } from '../utils/motion';

export default function SectionHeading({
  number,
  label,
  title,
  subtitle,
  theme = 'dark',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const isLight = theme === 'light';

  return (
    <motion.div
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeRiseVariants}
      className={`max-w-2xl ${className}`}
    >
      <div className="mb-4 flex items-center gap-3 font-mono text-xs tabular-nums">
        <span className={isLight ? 'text-[#075985] font-medium' : 'text-[#38BDF8] font-medium'}>
          {number}
        </span>
        <span className={isLight ? 'text-[#606B76]/50' : 'text-[#788392]'}>/</span>
        <span className={isLight ? 'text-[#606B76]' : 'text-[#A9B2BE]'}>{label}</span>
      </div>

      <h2
        className={`text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] ${
          isLight ? 'text-[#252A30]' : 'text-[#F3F5F7]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 text-[15px] sm:text-[16px] leading-[1.6] ${
            isLight ? 'text-[#606B76]' : 'text-[#A9B2BE]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
