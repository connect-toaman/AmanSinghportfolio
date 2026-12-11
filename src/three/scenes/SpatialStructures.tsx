import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { materialPresets } from '@/three/materials/metallicMaterials';

interface SpatialStructuresProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const MONOLITHS: Array<{
  position: [number, number, number];
  scale: [number, number, number];
  rotation: [number, number, number];
}> = [
  { position: [-4.2, -1.6, -4.5], scale: [0.55, 3.6, 0.55], rotation: [0.08, 0.35, -0.05] },
  { position: [4.4, -3.2, -5.2], scale: [0.42, 4.4, 0.42], rotation: [-0.06, -0.4, 0.04] },
  { position: [-3.6, -5.4, -3.8], scale: [1.6, 0.12, 1.6], rotation: [0.22, 0.45, 0.1] },
  { position: [3.2, -7.2, -4.8], scale: [0.35, 3.2, 0.35], rotation: [0.1, 0.2, -0.08] },
];

export function SpatialStructures({ scrollProgress, reducedMotion }: SpatialStructuresProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = scrollProgress * 2.4;
    groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.04;
  });

  return (
    <group ref={groupRef}>
      {MONOLITHS.map((item, idx) => (
        <mesh key={idx} position={item.position} scale={item.scale} rotation={item.rotation}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            {...(idx % 2 === 0 ? materialPresets.obsidianMetal : materialPresets.graphiteMatte)}
          />
        </mesh>
      ))}

      {/* Suspended architectural horizon arch */}
      <mesh position={[0, -4.2, -6.5]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[4.8, 0.03, 12, 72]} />
        <meshStandardMaterial {...materialPresets.brushedSilver} roughness={0.28} />
      </mesh>
    </group>
  );
}
