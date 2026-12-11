import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps {
  count: number;
  reducedMotion: boolean;
}

export function ParticleField({ count, reducedMotion }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for consistent framing
      const seed = i + 1;
      arr[i * 3] = (Math.sin(seed * 12.9898) * 43758.5453 % 1) * 14 - 7;
      arr[i * 3 + 1] = (Math.sin(seed * 78.233) * 43758.5453 % 1) * 18 - 11;
      arr[i * 3 + 2] = (Math.sin(seed * 37.719) * 43758.5453 % 1) * 10 - 8;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.018;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#c0c2c9"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
