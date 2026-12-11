import { ProjectCard3D } from '@/components/ui/ProjectCard3D';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { projectsData } from '@/data/projects';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="section-viewport w-full border-t border-silver/10"
    >
      <div className="container-editorial">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Spatially arranged personal and academic engineering systems. Select any project to inspect its technical breakdown."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:gap-10 md:items-start">
          {projectsData.map((project, index) => (
            <ProjectCard3D key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
