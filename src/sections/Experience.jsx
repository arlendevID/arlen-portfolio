import SectionHeading from '../components/SectionHeading';
import ExperienceItem from '../components/ExperienceItem';

export default function Experience({ experience }) {
  return (
    <section
      id="pengalaman"
      data-theme="light"
      className="border-b border-[#252A30]/10 bg-[#F5F5F2] text-[#252A30]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          number={experience.sectionNumber}
          label={experience.sectionLabel}
          title={experience.title}
          subtitle={experience.subtitle}
          theme="light"
        />

        <div className="mt-14">
          {experience.items.map((item, idx) => (
            <ExperienceItem
              key={item.id}
              item={item}
              isLast={idx === experience.items.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
