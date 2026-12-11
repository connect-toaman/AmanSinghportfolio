import { CameraRig } from '@/three/rig/CameraRig';
import { LightingRig } from '@/three/rig/LightingRig';
import { HeroSculpture } from '@/three/scenes/HeroSculpture';
import { SpatialStructures } from '@/three/scenes/SpatialStructures';
import { ParticleField } from '@/three/scenes/ParticleField';
import { ProjectShowcase3D } from '@/three/scenes/ProjectShowcase3D';
import type { PerformanceTier } from '@/types/portfolio';

interface PortfolioSceneProps {
  scrollProgress: number;
  isMobile: boolean;
  tier: PerformanceTier;
  particleCount: number;
  reducedMotion: boolean;
}

export function PortfolioScene({
  scrollProgress,
  isMobile,
  tier,
  particleCount,
  reducedMotion,
}: PortfolioSceneProps) {
  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 7, 19]} />

      <LightingRig tier={tier} />
      <CameraRig
        scrollProgress={scrollProgress}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <HeroSculpture
        scrollProgress={scrollProgress}
        isMobile={isMobile}
        tier={tier}
        reducedMotion={reducedMotion}
      />
      <SpatialStructures scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      <ProjectShowcase3D scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      <ParticleField count={particleCount} reducedMotion={reducedMotion} />
    </>
  );
}
