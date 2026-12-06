import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

export default function Projects({ projects }) {
  return (
    <section
      id="proyek"
      data-theme="dark"
      className="border-b border-[#303844] bg-[#101318] text-[#F3F5F7]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          number={projects.sectionNumber}
          label={projects.sectionLabel}
          title={projects.title}
          subtitle={projects.subtitle}
          theme="dark"
        />

        <div className="mt-14 flex flex-col gap-8 lg:gap-10">
          {projects.items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
