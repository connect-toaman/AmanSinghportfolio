import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { materialPresets } from '@/three/materials/metallicMaterials';

interface ProjectShowcase3DProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const PANELS: Array<{ xFactor: number; y: number; z: number; rotation: [number, number, number] }> = [
  { xFactor: -0.32, y: -3.2, z: -2.5, rotation: [0.05, 0.32, 0] },
  { xFactor: 0.34, y: -4.0, z: -2.8, rotation: [-0.04, -0.36, 0] },
  { xFactor: -0.3, y: -5.0, z: -2.6, rotation: [0.06, 0.28, 0] },
  { xFactor: 0.31, y: -5.9, z: -2.9, rotation: [-0.05, -0.3, 0] },
];

export function ProjectShowcase3D({ scrollProgress, reducedMotion }: ProjectShowcase3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const spreadWidth = Math.max(7.5, viewport.width);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = scrollProgress * 1.6;
    groupRef.current.children.forEach((child, idx) => {
      child.position.y = PANELS[idx].y + Math.sin(t * 0.6 + idx) * 0.08;
    });
  });

  return (
    <group ref={groupRef}>
      {PANELS.map((panel, idx) => (
        <group
          key={idx}
          position={[panel.xFactor * spreadWidth, panel.y, panel.z]}
          rotation={panel.rotation}
        >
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
