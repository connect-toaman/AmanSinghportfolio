import { useEffect, useState } from 'react';
import { MonogramLogo } from '@/components/ui/MonogramLogo';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setDismissed(true);
      onComplete?.();
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 600;

    const tick = (now: number) => {
      const elapsed = now - start;
      const next = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(next);

      if (next < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDismissed(true);
          onComplete?.();
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  if (dismissed) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian text-platinum transition-opacity duration-500"
    >
      <div className="flex flex-col items-center gap-6">
        <MonogramLogo size={56} className="text-platinum animate-pulse" />
        <div className="flex items-center gap-4 font-mono text-xs tracking-[0.22em] text-silver uppercase">
          <span>Initializing</span>
          <span className="tabular-nums text-platinum">{String(progress).padStart(3, '0')}%</span>
        </div>
        <div className="h-[1px] w-44 overflow-hidden bg-slateDark">
          <div
            className="h-full bg-platinum transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            onComplete?.();
          }}
          className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ash hover:text-platinum transition-colors"
        >
          Enter
        </button>
      </div>
    </div>
  );
}
