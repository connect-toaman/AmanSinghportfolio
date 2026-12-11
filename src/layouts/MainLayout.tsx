import { Suspense, lazy, useEffect, type ReactNode } from 'react';
import { initLenis } from '@/animations/lenisSetup';
import { Navbar } from '@/components/navigation/Navbar';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';
import { Footer } from '@/components/ui/Footer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const CanvasRoot = lazy(() =>
  import('@/three/CanvasRoot').then((mod) => ({ default: mod.CanvasRoot }))
);

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const cleanup = initLenis(reducedMotion);
    return cleanup;
  }, [reducedMotion]);

  return (
    <div className="relative min-h-screen bg-obsidian text-platinum flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Suspense fallback={null}>
        <CanvasRoot />
      </Suspense>

      <ScrollProgress />
      <Navbar />

      <main
        id="main-content"
        className="relative z-10 flex-1 pt-[var(--nav-height)] pointer-events-none [&_*]:pointer-events-auto"
      >
        {children}
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
