import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { WebGLErrorBoundary } from '@/components/feedback/WebGLErrorBoundary';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { PortfolioScene } from '@/three/scenes/PortfolioScene';

function StaticFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_68%_28%,rgba(192,194,201,0.12),transparent_52%)]"
    />
  );
}

export function CanvasRoot() {
  const webglSupported = useWebGLSupport();
  const { tier, dpr, isMobile, particleCount } = useDevicePerformance();
  const reducedMotion = useReducedMotion();
  const scrollProgress = useScrollProgress();

  if (!webglSupported) {
    return <StaticFallbackBackdrop />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticFallbackBackdrop />}>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 w-full h-[100svh] pointer-events-auto"
        style={{ touchAction: 'pan-y' }}
      >
        <Canvas
          className="w-full h-full block"
          dpr={dpr}
          camera={{ position: [0, 0, isMobile ? 8.8 : 6.4], fov: isMobile ? 48 : 42, near: 0.1, far: 45 }}
          gl={{
            antialias: tier !== 'low',
            powerPreference: 'high-performance',
            alpha: false,
          }}
        >
          <Suspense fallback={null}>
            <PortfolioScene
              scrollProgress={scrollProgress}
              isMobile={isMobile}
              tier={tier}
              particleCount={particleCount}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
