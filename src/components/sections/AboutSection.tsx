import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Aman Kumar Singh"
      className="container-editorial border-t border-silver/10 py-24 md:py-32"
    >
      <SectionHeader
        index="01"
        eyebrow="Profile & Approach"
        title="Engineering with Clarity"
        subtitle={profileData.aboutIntro}
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div data-reveal className="lg:col-span-5">
          <div className="glass-panel group relative overflow-hidden p-3 transition-transform duration-500 hover:-translate-y-1 hover:border-platinum/35">
            {profileData.portraitUrl ? (
              <div className="relative overflow-hidden">
                <img
                  src={profileData.portraitUrl}
                  alt={`${profileData.name} portrait`}
                  className="aspect-[4/5] w-full object-cover object-top grayscale contrast-110 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent"
                />
              </div>
            ) : (
              <MediaPlaceholder
                label="Portrait Photograph (Pending Upload)"
                aspectClass="aspect-[4/5]"
              />
            )}
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
            {profileData.portraitUrl
              ? 'Portrait & Spatial Frame'
              : 'Awaiting high-resolution portrait upload'}
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-8">
          <div data-reveal className="glass-panel p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-silver">
              Development Approach
            </h3>
            <p className="mt-4 text-base sm:text-lg text-platinum/90 leading-relaxed">
              {profileData.developmentApproach}
            </p>
          </div>

          <div data-reveal className="glass-panel p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-silver">
              Engagement &amp; Opportunities
            </h3>
            <p className="mt-3 text-sm text-ash">
              Location-independent collaboration across global teams and product-focused engineering
              environments.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {profileData.availability.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border border-silver/15 bg-obsidian/50 px-4 py-3"
                >
                  <span className="h-1.5 w-1.5 bg-silver" aria-hidden="true" />
                  <span className="font-mono text-xs text-platinum">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
