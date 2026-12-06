import { motion, useReducedMotion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import { fadeRiseVariants, viewportOnce } from '../utils/motion';

export default function About({ about }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="tentang"
      data-theme="light"
      className="border-b border-[#252A30]/10 bg-[#F5F5F2] text-[#252A30]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Left Column: Heading + Profile Spec Sheet */}
          <div className="lg:col-span-5">
            <SectionHeading
              number={about.sectionNumber}
              label={about.sectionLabel}
              title={about.title}
              subtitle={about.subtitle}
              theme="light"
            />

            <motion.dl
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeRiseVariants}
              className="mt-10 divide-y divide-[#252A30]/10 border-y border-[#252A30]/10"
            >
              {about.details.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-12 items-baseline gap-4 py-3.5"
                >
                  <dt className="col-span-5 font-mono text-[12px] text-[#606B76]">
                    {item.label}
                  </dt>
                  <dd className="col-span-7 text-[14px] font-medium text-[#252A30]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Editorial Right Column: Narrative Paragraphs */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeRiseVariants}
            className="lg:col-span-7 lg:pt-8"
          >
            <div className="space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'text-[18px] sm:text-[20px] font-normal leading-[1.55] text-[#252A30]'
                      : 'text-[15px] sm:text-[16px] leading-[1.7] text-[#606B76]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
