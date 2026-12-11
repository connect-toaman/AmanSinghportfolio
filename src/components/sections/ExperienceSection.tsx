import { SectionHeader } from '@/components/ui/SectionHeader';
import { educationData, experienceData, leadershipData } from '@/data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience and Education"
      className="section-viewport w-full border-t border-silver/10"
    >
      <div className="container-editorial">
        <SectionHeader
          index="04"
          eyebrow="Trajectory"
          title="Experience &amp; Education"
          subtitle="Confirmed professional roles, academic credentials, and campus leadership records."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Professional Experience */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.22em] text-silver">
              Professional Experience
            </h3>
            <div className="relative space-y-6 border-l border-silver/20 pl-6">
              {experienceData.map((item) => (
                <div key={item.id} data-reveal className="glass-panel relative p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-7 h-2.5 w-2.5 border border-platinum bg-obsidian"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-silver">
                      {item.period}
                    </span>
                    <span className="font-mono text-[11px] text-ash">{item.location}</span>
                  </div>
                  <h4 className="mt-2 text-xl font-display font-semibold text-platinum">
                    {item.role}
                  </h4>
                  <p className="font-mono text-xs text-silver/90 mt-1">{item.organization}</p>
                  <p className="mt-3 text-sm sm:text-base text-silver/85 leading-relaxed">
                    {item.description}
                  </p>
                  {item.detailsPending ? (
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
                      Department, joining date &amp; responsibilities pending confirmation
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {/* Education & Leadership */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.22em] text-silver">
                Education
              </h3>
              <div className="space-y-4">
                {educationData.map((edu) => (
                  <div key={edu.id} data-reveal className="glass-panel p-5 sm:p-6">
                    <div className="flex items-center justify-between font-mono text-[11px] text-ash">
                      <span>{edu.period}</span>
                      <span className="text-silver">{edu.score}</span>
                    </div>
                    <h4 className="mt-2 text-lg font-display font-semibold text-platinum">
                      {edu.credential}
                    </h4>
                    <p className="mt-1 text-sm text-silver/85">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-silver">
                Leadership &amp; Activities
              </h3>
              <div data-reveal className="glass-panel p-5 sm:p-6 space-y-3">
                {leadershipData.map((item) => (
                  <div
                    key={item.id}
                    className="border-b border-silver/10 pb-3 last:border-none last:pb-0"
                  >
                    <p className="font-display text-sm sm:text-base font-medium text-platinum">
                      {item.organization}
                    </p>
                    <p className="font-mono text-[11px] text-ash mt-0.5">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
