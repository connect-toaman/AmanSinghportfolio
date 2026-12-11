import { ArrowDownRight, FileText, Mail } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { contactData } from '@/data/contact';
import { profileData } from '@/data/profile';

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="container-editorial relative flex min-h-[calc(100vh-var(--nav-height))] flex-col justify-center py-16 md:py-24"
    >
      <div className="max-w-3xl">
        <div
          data-reveal
          className="mb-6 inline-flex items-center gap-3 border border-silver/20 bg-graphite/70 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-platinum" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
            {profileData.headline}
          </span>
        </div>

        <SplitTextReveal
          as="h1"
          className="text-5xl sm:text-7xl md:text-8xl font-display font-bold tracking-tight text-platinum leading-[0.95]"
        >
          {profileData.name}
        </SplitTextReveal>

        <p
          data-reveal
          className="mt-6 max-w-2xl text-lg sm:text-xl text-silver leading-relaxed"
        >
          {profileData.tagline}
        </p>

        <p data-reveal className="mt-4 max-w-xl text-sm sm:text-base text-ash leading-relaxed">
          {profileData.shortIntro}
        </p>

        <div data-reveal className="mt-6 flex flex-wrap gap-2">
          {profileData.positioning.map((role) => (
            <span
              key={role}
              className="border border-silver/15 bg-obsidian/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-silver/90"
            >
              {role}
            </span>
          ))}
        </div>

        <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href="#projects" variant="primary">
            <span>Explore Work</span>
            <ArrowDownRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton href={`mailto:${contactData.email}`} variant="secondary">
            <Mail className="h-4 w-4" />
            <span>Contact</span>
          </MagneticButton>

          {contactData.resumePath ? (
            <MagneticButton href={contactData.resumePath} download variant="secondary">
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </MagneticButton>
          ) : (
            <MagneticButton href="#contact" variant="secondary">
              <FileText className="h-4 w-4" />
              <span>Resume / Links</span>
            </MagneticButton>
          )}
        </div>
      </div>

      <div className="mt-16 hidden md:flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
        <span className="h-[1px] w-10 bg-silver/30" aria-hidden="true" />
        <span>Drag 3D sculpture or scroll to explore</span>
      </div>
    </section>
  );
}
