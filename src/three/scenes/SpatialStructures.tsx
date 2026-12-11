import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { materialPresets } from '@/three/materials/metallicMaterials';

interface SpatialStructuresProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const MONOLITHS: Array<{
  xFactor: number;
  y: number;
  z: number;
  scale: [number, number, number];
  rotation: [number, number, number];
}> = [
  { xFactor: -0.44, y: -1.6, z: -4.5, scale: [0.55, 3.8, 0.55], rotation: [0.08, 0.35, -0.05] },
  { xFactor: 0.46, y: -3.2, z: -5.2, scale: [0.42, 4.6, 0.42], rotation: [-0.06, -0.4, 0.04] },
  { xFactor: -0.38, y: -5.4, z: -3.8, scale: [1.6, 0.12, 1.6], rotation: [0.22, 0.45, 0.1] },
  { xFactor: 0.36, y: -7.2, z: -4.8, scale: [0.35, 3.4, 0.35], rotation: [0.1, 0.2, -0.08] },
];

export function SpatialStructures({ scrollProgress, reducedMotion }: SpatialStructuresProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const spreadWidth = Math.max(8, viewport.width * 1.15);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = scrollProgress * 2.4;
    groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.04;
  });

  return (
    <group ref={groupRef}>
      {MONOLITHS.map((item, idx) => (
        <mesh
          key={idx}
          position={[item.xFactor * spreadWidth, item.y, item.z]}
          scale={item.scale}
          rotation={item.rotation}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            {...(idx % 2 === 0 ? materialPresets.obsidianMetal : materialPresets.graphiteMatte)}
          />
        </mesh>
      ))}

      {/* Suspended architectural horizon arch */}
      <mesh position={[0, -4.2, -6.5]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[Math.max(4.8, spreadWidth * 0.48), 0.03, 12, 72]} />
        <meshStandardMaterial {...materialPresets.brushedSilver} roughness={0.28} />
      </mesh>
    </group>
  );
}
