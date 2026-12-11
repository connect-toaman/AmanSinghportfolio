import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { materialPresets } from '@/three/materials/metallicMaterials';

interface ProjectShowcase3DProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const PANELS: Array<{ position: [number, number, number]; rotation: [number, number, number] }> = [
  { position: [-2.8, -3.2, -2.5], rotation: [0.05, 0.32, 0] },
  { position: [2.9, -4.0, -2.8], rotation: [-0.04, -0.36, 0] },
  { position: [-2.6, -5.0, -2.6], rotation: [0.06, 0.28, 0] },
  { position: [2.7, -5.9, -2.9], rotation: [-0.05, -0.3, 0] },
];

export function ProjectShowcase3D({ scrollProgress, reducedMotion }: ProjectShowcase3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = scrollProgress * 1.6;
    groupRef.current.children.forEach((child, idx) => {
      child.position.y = PANELS[idx].position[1] + Math.sin(t * 0.6 + idx) * 0.08;
    });
  });

  return (
    <group ref={groupRef}>
      {PANELS.map((panel, idx) => (
        <group key={idx} position={panel.position} rotation={panel.rotation}>
          <mesh>
            <boxGeometry args={[1.6, 1.0, 0.03]} />
            <meshStandardMaterial {...materialPresets.architecturalGlass} />
          </mesh>
          <mesh position={[0, 0, -0.02]}>
            <boxGeometry args={[1.64, 1.04, 0.01]} />
            <meshStandardMaterial {...materialPresets.brushedSilver} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
