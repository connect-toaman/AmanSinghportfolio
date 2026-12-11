import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectCard3DProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard3D({ project, index }: ProjectCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 7).toFixed(2);
    const rotateY = (x * 7).toFixed(2);
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      ref={cardRef}
      data-reveal
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`glass-panel group relative flex flex-col justify-between p-6 sm:p-7 hover:border-platinum/40 ${
        index % 2 === 1 ? 'md:mt-12' : ''
      }`}
    >
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
          <span>
            0{index + 1} / {project.category}
          </span>
          <span>{project.subtitle}</span>
        </div>

        <div className="mb-6 overflow-hidden">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <MediaPlaceholder label={project.title} aspectClass="aspect-video" />
          )}
        </div>

        <h3 className="text-2xl font-display font-semibold text-platinum group-hover:text-silver transition-colors">
          {project.title}
        </h3>
        <p className="mt-3 text-sm sm:text-base text-silver/85 leading-relaxed">
          {project.summary}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-silver/10 flex flex-col gap-5">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-silver/15 bg-obsidian/60 px-2.5 py-1 font-mono text-[11px] text-silver"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center justify-between border border-silver/25 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-platinum hover:border-platinum hover:bg-platinum hover:text-obsidian transition-colors"
        >
          <span>Inspect Architecture</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
