interface MediaPlaceholderProps {
  label: string;
  aspectClass?: string;
}

export function MediaPlaceholder({ label, aspectClass = 'aspect-video' }: MediaPlaceholderProps) {
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden border border-silver/15 bg-graphite ${aspectClass}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(232,233,237,0.08),transparent_55%)]"
      />
      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
          Visual Asset Pending
        </span>
        <span className="font-display text-sm text-silver">{label}</span>
      </div>
    </div>
  );
}
