import SectionHeading from '../components/SectionHeading';
import SkillGroup from '../components/SkillGroup';

export default function Skills({ skills }) {
  const [frontend, backend, mobile, database, tools] = skills.groups;

  return (
    <section
      id="keahlian"
      data-theme="dark"
      className="border-b border-[#303844] bg-[#101318] text-[#F3F5F7]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          number={skills.sectionNumber}
          label={skills.sectionLabel}
          title={skills.title}
          subtitle={skills.subtitle}
          theme="dark"
        />

        {/* Asymmetric 12-column structured rhythm instead of uniform cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {frontend && (
            <SkillGroup
              group={frontend}
              className="md:col-span-6 lg:col-span-7"
            />
          )}
          {backend && (
            <SkillGroup
              group={backend}
              className="md:col-span-3 lg:col-span-5"
            />
          )}
          {mobile && (
            <SkillGroup
              group={mobile}
              className="md:col-span-3 lg:col-span-4"
            />
          )}
          {database && (
            <SkillGroup
              group={database}
              className="md:col-span-3 lg:col-span-4"
            />
          )}
          {tools && (
            <SkillGroup
              group={tools}
              className="md:col-span-3 lg:col-span-4"
            />
          )}
        </div>
      </div>
    </section>
  );
}
