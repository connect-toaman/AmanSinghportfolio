import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { createSectionReveal } from '@/animations/scrollTimelines';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { PageMeta } from '@/components/seo/PageMeta';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }, 60);
      }
    }
  }, [location.hash, reducedMotion]);

  useEffect(() => {
    const cleanup = createSectionReveal(containerRef.current, reducedMotion);
    return cleanup;
  }, [reducedMotion]);

  return (
    <div ref={containerRef}>
      <PageMeta />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}
