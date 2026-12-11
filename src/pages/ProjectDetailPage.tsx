import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { createSectionReveal } from '@/animations/scrollTimelines';
import { PageMeta } from '@/components/seo/PageMeta';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { projectsData } from '@/data/projects';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const currentIndex = projectsData.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    const cleanup = createSectionReveal(containerRef.current, reducedMotion);
    return cleanup;
  }, [slug, reducedMotion]);

  if (!project) {
    return (
      <section className="container-editorial py-24 md:py-32">
        <PageMeta title="Project Not Found" />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-ash">404</span>
        <h1 className="mt-3 text-4xl font-display font-bold text-platinum">Project not found</h1>
        <p className="mt-3 text-silver">
          The requested project dossier could not be located.
        </p>
        <div className="mt-8">
          <Link to="/">
            <MagneticButton variant="primary">Return Home</MagneticButton>
          </Link>
        </div>
      </section>
    );
  }

  const prevProject =
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <article ref={containerRef} className="w-full min-h-[calc(100svh-var(--nav-height))] py-12 md:py-16">
      <div className="container-editorial">
      <PageMeta title={project.title} description={project.summary} />

      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-silver/10 pb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-silver hover:text-platinum transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>

        <span className="font-mono text-xs uppercase tracking-[0.22em] text-ash">
          Dossier {project.indexLabel} / 0{projectsData.length}
        </span>
      </div>

      {/* Introduction */}
      <header className="mt-10 md:mt-14">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-ash">
          <span className="text-silver">{project.category} Project</span>
          <span className="h-[1px] w-6 bg-silver/30" aria-hidden="true" />
          <span>{project.subtitle}</span>
        </div>

        <SplitTextReveal
          as="h1"
          className="mt-4 text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tight text-platinum leading-[1.02]"
        >
          {project.title}
        </SplitTextReveal>

        <p data-reveal className="mt-6 max-w-3xl text-lg sm:text-xl text-silver leading-relaxed">
          {project.summary}
        </p>

        {/* Action Links */}
        <div data-reveal className="mt-8 flex flex-wrap items-center gap-4">
          {project.liveUrl ? (
            <MagneticButton
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </MagneticButton>
          ) : (
            <span className="inline-flex items-center gap-2 border border-silver/15 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ash">
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo URL Pending</span>
            </span>
          )}

          {project.repoUrl ? (
            <MagneticButton
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
            >
              <Code2 className="h-4 w-4" />
              <span>GitHub Repository</span>
            </MagneticButton>
          ) : (
            <span className="inline-flex items-center gap-2 border border-silver/15 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ash">
              <Code2 className="h-4 w-4" />
              <span>Repository URL Pending</span>
            </span>
          )}
        </div>
      </header>

      {/* Media Showcase + Problem & Overview */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
        <div data-reveal className="glass-panel p-3 lg:col-span-7 flex flex-col justify-center">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={`${project.title} preview`}
              className="aspect-video w-full object-cover"
            />
          ) : (
            <MediaPlaceholder label={`${project.title} — Screenshot Pending`} />
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <section data-reveal className="glass-panel p-6 sm:p-8 flex-1 flex flex-col justify-center">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-silver">
              Problem &amp; Objective
            </h2>
            <p className="mt-4 text-base text-platinum/90 leading-relaxed">{project.objective}</p>
          </section>

          <section data-reveal className="glass-panel p-6 sm:p-8 flex-1 flex flex-col justify-center">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-silver">
              Project Overview
            </h2>
            <p className="mt-4 text-base text-platinum/90 leading-relaxed">{project.description}</p>
          </section>
        </div>
      </div>

      {/* Technical Stack, Features & Implementation */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <section data-reveal className="glass-panel p-6 sm:p-8 lg:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-silver">
            Technical Stack
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-silver/25 bg-obsidian/70 px-3 py-1.5 font-mono text-xs text-platinum"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section data-reveal className="glass-panel p-6 sm:p-8 lg:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-silver">
            Key Features
          </h2>
          <ul className="mt-5 space-y-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-silver leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-silver" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section data-reveal className="glass-panel p-6 sm:p-8 lg:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-silver">
            Verified Implementation
          </h2>
          <ul className="mt-5 space-y-3">
            {project.implementationDetails.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-sm text-silver leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-platinum" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Navigation to Other Projects */}
      <nav
        aria-label="Project navigation"
        className="mt-16 grid gap-4 border-t border-silver/15 pt-10 sm:grid-cols-2"
      >
        <Link
          to={`/projects/${prevProject.slug}`}
          className="glass-panel group flex items-center justify-between p-6 hover:border-platinum/40 transition-colors"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
              Previous Project
            </span>
            <p className="mt-1 font-display text-lg font-medium text-platinum group-hover:text-silver transition-colors">
              {prevProject.title}
            </p>
          </div>
          <ArrowLeft className="h-5 w-5 text-silver group-hover:text-platinum transition-colors" />
        </Link>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="glass-panel group flex items-center justify-between p-6 hover:border-platinum/40 transition-colors"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
              Next Project
            </span>
            <p className="mt-1 font-display text-lg font-medium text-platinum group-hover:text-silver transition-colors">
              {nextProject.title}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-silver group-hover:text-platinum transition-colors" />
        </Link>
      </nav>

      <div className="mt-8 flex justify-center">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-silver hover:text-platinum transition-colors"
        >
          <span>All Featured Projects</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      </div>
    </article>
  );
}
