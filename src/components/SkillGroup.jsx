import {
  Layout,
  Server,
  Smartphone,
  Database,
  Wrench,
  Code2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { fadeRiseVariants, viewportOnce } from '../utils/motion';

const iconMap = {
  layout: Layout,
  server: Server,
  smartphone: Smartphone,
  database: Database,
  wrench: Wrench,
};

export default function SkillGroup({ group, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const IconComponent = iconMap[group.icon] || Code2;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeRiseVariants}
      className={`flex flex-col justify-between rounded-[14px] border border-[#303844] bg-[#1D242E] p-6 transition-colors duration-150 hover:border-[#3E4958] ${className}`}
    >
      <div>
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[#303844] bg-[#171C23] text-[#788392]">
            <IconComponent size={16} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <h3 className="text-[16px] font-medium text-[#F3F5F7]">
            {group.title}
          </h3>
        </div>

        {group.description && (
          <p className="mt-3 text-[13px] leading-[1.55] text-[#A9B2BE]">
            {group.description}
          </p>
        )}
      </div>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Daftar teknologi ${group.title}`}>
        {group.items.map((tech) => (
          <li
            key={tech}
            className="inline-flex h-8 items-center rounded-[6px] border border-[#303844] bg-[#171C23] px-3 font-mono text-[13px] text-[#F3F5F7] transition-colors duration-150 hover:border-[#38BDF8]/50 hover:bg-[#101318]"
          >
            {tech}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
