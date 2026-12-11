import { ProjectCard3D } from '@/components/ui/ProjectCard3D';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { projectsData } from '@/data/projects';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="container-editorial border-t border-silver/10 py-24 md:py-32"
    >
      <SectionHeader
        index="03"
        eyebrow="Selected Work"
        title="Featured Projects"
        subtitle="Spatially arranged personal and academic engineering systems. Select any project to inspect its technical breakdown."
      />

      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        {projectsData.map((project, index) => (
          <ProjectCard3D key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
