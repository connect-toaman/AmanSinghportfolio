import { useRef } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { materialPresets } from '@/three/materials/metallicMaterials';
import type { PerformanceTier } from '@/types/portfolio';

interface HeroSculptureProps {
  scrollProgress: number;
  isMobile: boolean;
  tier: PerformanceTier;
  reducedMotion: boolean;
}

export function HeroSculpture({
  scrollProgress,
  isMobile,
  tier,
  reducedMotion,
}: HeroSculptureProps) {
  const { viewport } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });
  const dragRotation = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    dragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    dragRotation.current.y += dx * 0.008;
    dragRotation.current.x += dy * 0.008;
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const damp = Math.min(1, delta * 4);

    if (rootRef.current) {
      const targetX = isMobile ? 0 : Math.min(2.8, Math.max(1.35, viewport.width * 0.22));
      const targetY = isMobile ? 0.55 - scrollProgress * 0.9 : 0.1 - scrollProgress * 1.1;
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, damp);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, damp);

      if (!reducedMotion) {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          dragRotation.current.y + scrollProgress * Math.PI * 1.25 + t * 0.12,
          damp
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          dragRotation.current.x + Math.sin(t * 0.3) * 0.1,
          damp
        );
      }
    }

    if (!reducedMotion) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z = t * 0.18;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.x = -t * 0.24;
        innerRingRef.current.rotation.y = t * 0.15;
      }
      if (coreRef.current) {
        coreRef.current.rotation.y = -t * 0.35;
        coreRef.current.rotation.z = t * 0.2;
      }
    }
  });

  const radialSegments = tier === 'low' ? 32 : 64;
  const scale = isMobile ? 0.72 : Math.min(1.22, Math.max(0.88, viewport.width / 8.5));

  return (
    <group
      ref={rootRef}
      scale={scale}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Outer brushed silver architectural ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.65, 0.045, 16, radialSegments]} />
        <meshStandardMaterial {...materialPresets.brushedSilver} />
      </mesh>

      {/* Tilted obsidian monolith ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 3, 0, Math.PI / 6]}>
        <torusGeometry args={[1.22, 0.08, 16, radialSegments]} />
        <meshStandardMaterial {...materialPresets.obsidianMetal} />
      </mesh>

      {/* Suspended glass-like orbital frame */}
      <mesh rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
        <torusGeometry args={[0.88, 0.025, 12, radialSegments]} />
        <meshStandardMaterial {...materialPresets.architecturalGlass} />
      </mesh>

      {/* Faceted obsidian-platinum core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial {...materialPresets.brushedSilver} roughness={0.14} />
      </mesh>
    </group>
  );
}
