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
      className="relative flex w-full min-h-[calc(100svh-var(--nav-height))] flex-col justify-between py-12 md:py-16"
    >
      <div className="container-editorial my-auto grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-7 xl:col-span-7">
          <div className="mb-6 inline-flex max-w-full items-center gap-3 border border-silver/20 bg-graphite/70 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-platinum" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-silver">
              {profileData.headline}
            </span>
          </div>

          <SplitTextReveal
            as="h1"
            className="text-4xl sm:text-6xl lg:text-8xl xl:text-[6.25rem] font-display font-bold tracking-tight text-platinum leading-[0.96]"
          >
            {profileData.name}
          </SplitTextReveal>

          <p className="mt-6 max-w-2xl text-lg sm:text-xl xl:text-2xl text-silver leading-relaxed">
            {profileData.tagline}
          </p>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-ash leading-relaxed">
            {profileData.shortIntro}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {profileData.positioning.map((role) => (
              <span
                key={role}
                className="border border-silver/15 bg-obsidian/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-silver/90"
              >
                {role}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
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

        {/* Right viewport spatial frame reserved for interactive 3D HeroSculpture */}
        <div
          aria-hidden="true"
          className="hidden lg:flex lg:col-span-5 flex-col items-end justify-end self-end pb-4"
        >
          <div className="glass-panel px-4 py-3 text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ash">
              Interactive 3D Exhibition
            </p>
            <p className="mt-1 font-mono text-xs text-silver">
              Drag sculpture · Scroll to navigate
            </p>
          </div>
        </div>
      </div>

      <div className="container-editorial mt-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-10 bg-silver/30" aria-hidden="true" />
          <span>Scroll to explore</span>
        </div>
        <span className="hidden sm:inline">00 / Introduction</span>
      </div>
    </section>
  );
}
