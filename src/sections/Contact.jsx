import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import ContactItem from '../components/ContactItem';
import { fadeRiseVariants, viewportOnce } from '../utils/motion';

export default function Contact({ contact }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="kontak"
      data-theme="dark"
      className="bg-[#101318] text-[#F3F5F7]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Intro + Primary Email CTA */}
          <div className="lg:col-span-5">
            <SectionHeading
              number={contact.sectionNumber}
              label={contact.sectionLabel}
              title={contact.title}
              theme="dark"
            />

            <motion.div
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeRiseVariants}
              className="mt-5"
            >
              <p className="text-[20px] sm:text-[22px] font-normal leading-[1.35] text-[#F3F5F7]">
                {contact.headline}
              </p>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#A9B2BE]">
                {contact.description}
              </p>

              <div className="mt-8">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex h-11 items-center gap-2.5 rounded-[8px] bg-[#F3F5F7] px-5 text-[14px] font-medium text-[#101318] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-[background-color,transform] duration-150 hover:bg-[#E2E7EC] active:scale-[0.98]"
                >
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Kirim Email</span>
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Structured Contact Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeRiseVariants}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            <div className="sm:col-span-2">
              <ContactItem
                icon={Mail}
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
              />
            </div>

            <ContactItem
              icon={Phone}
              label="Telepon"
              value={contact.phone}
              href={contact.phoneHref}
            />

            <ContactItem
              icon={MapPin}
              label="Lokasi"
              value={contact.location}
            />

            <ContactItem
              icon={Github}
              label="GitHub"
              value={contact.githubHandle}
              href={contact.githubUrl}
              external
            />

            <ContactItem
              icon={Linkedin}
              label="LinkedIn"
              value={contact.linkedinHandle}
              href={contact.linkedinUrl}
              external
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
