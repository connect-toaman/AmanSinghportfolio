import { SectionHeader } from '@/components/ui/SectionHeader';
import { skillCategories, workflowNote } from '@/data/skills';
import type { ProficiencyLevel } from '@/types/portfolio';

const levelBadgeStyles: Record<ProficiencyLevel, string> = {
  Advanced: 'border-platinum/50 text-platinum bg-platinum/10',
  Intermediate: 'border-silver/35 text-silver bg-silver/5',
  Basic: 'border-silver/20 text-silver/80 bg-transparent',
  Learning: 'border-ash/40 text-ash bg-transparent',
  Used: 'border-silver/30 text-silver bg-transparent',
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="section-viewport w-full border-t border-silver/10"
    >
      <div className="container-editorial">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="Technical Stack"
          subtitle={workflowNote}
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              data-reveal
              className="glass-panel p-6 sm:p-7 flex flex-col justify-between"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-silver mb-6">
                {category.title}
              </h3>

              <ul className="divide-y divide-silver/10">
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="font-display text-base sm:text-lg text-platinum">
                      {skill.name}
                    </span>
                    <span
                      className={`shrink-0 border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] ${levelBadgeStyles[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
