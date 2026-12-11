interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-ash">
        <span className="text-silver">{index}</span>
        <span className="h-[1px] w-8 bg-silver/30" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-semibold tracking-tight text-platinum">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-silver/85 leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
