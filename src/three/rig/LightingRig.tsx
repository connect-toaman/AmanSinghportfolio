import { Environment, Lightformer } from '@react-three/drei';
import type { PerformanceTier } from '@/types/portfolio';

interface LightingRigProps {
  tier: PerformanceTier;
}

export function LightingRig({ tier }: LightingRigProps) {
  return (
    <>
      <ambientLight intensity={0.28} color="#d6d8e0" />

      {/* Key architectural spotlight */}
      <directionalLight position={[5, 7, 5]} intensity={2.1} color="#f5f6fa" />

      {/* Cool silver rim light */}
      <directionalLight position={[-6, -2, -4]} intensity={1.15} color="#a9b0c2" />

      {/* Subtle top fill */}
      <pointLight position={[0, 4, 2]} intensity={0.9} distance={16} color="#ffffff" />

      {/* Procedural studio reflections without external HDRI network fetch */}
      <Environment resolution={tier === 'low' ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#ffffff"
          position={[0, 5, -3]}
          scale={[10, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#b8bcc8"
          position={[-6, 1, 2]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#e8e9ed"
          position={[5, -2, 3]}
          scale={3}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}
