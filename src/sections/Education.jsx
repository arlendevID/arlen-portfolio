import { GraduationCap, Award, Globe } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import { fadeRiseVariants, viewportOnce } from '../utils/motion';

export default function Education({ education }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="pendidikan"
      data-theme="light"
      className="border-b border-[#252A30]/10 bg-[#F5F5F2] text-[#252A30]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          number={education.sectionNumber}
          label={education.sectionLabel}
          title={education.title}
          subtitle={education.subtitle}
          theme="light"
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Academic Education + Languages */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeRiseVariants}
            className="flex flex-col justify-between gap-10 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2.5 border-b border-[#252A30]/12 pb-3">
                <span className="flex h-6 w-6 items-center justify-center text-[#075985]">
                  <GraduationCap size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="text-[16px] font-medium text-[#252A30]">
                  Pendidikan
                </h3>
              </div>

              <div className="mt-6 flex flex-col gap-5">
                {education.academic.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-[12px] border border-[#252A30]/10 bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                  >
                    <p className="font-mono text-[12px] text-[#075985] tabular-nums">
                      {edu.period}
                    </p>
                    <h4 className="mt-1.5 text-[16px] font-medium text-[#252A30]">
                      {edu.institution}
                    </h4>
                    <p className="mt-1 text-[14px] text-[#606B76]">
                      {edu.degree}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages Sub-section */}
            <div>
              <div className="flex items-center gap-2.5 border-b border-[#252A30]/12 pb-3">
                <span className="flex h-6 w-6 items-center justify-center text-[#075985]">
                  <Globe size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="text-[16px] font-medium text-[#252A30]">
                  Bahasa
                </h3>
              </div>

              <ul className="mt-4 divide-y divide-[#252A30]/10 rounded-[12px] border border-[#252A30]/10 bg-[#FFFFFF] px-5">
                {education.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between py-3.5 text-[14px]"
                  >
                    <span className="font-medium text-[#252A30]">{lang.name}</span>
                    <span className="font-mono text-[12px] text-[#606B76]">
                      {lang.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Certifications & Training Editorial List */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeRiseVariants}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2.5 border-b border-[#252A30]/12 pb-3">
              <span className="flex h-6 w-6 items-center justify-center text-[#075985]">
                <Award size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="text-[16px] font-medium text-[#252A30]">
                Pelatihan &amp; Sertifikasi
              </h3>
            </div>

            <div className="mt-6 divide-y divide-[#252A30]/10 rounded-[12px] border border-[#252A30]/10 bg-[#FFFFFF] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              {education.certifications.map((cert, index) => (
                <div
                  key={cert.id}
                  className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 font-mono text-[12px] text-[#606B76] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="text-[15px] font-medium text-[#252A30]">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-[13px] text-[#606B76]">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <span className="pl-7 font-mono text-[12px] text-[#075985] tabular-nums sm:pl-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
