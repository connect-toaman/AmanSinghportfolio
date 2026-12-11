import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  scrollProgress: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function CameraRig({ scrollProgress, isMobile, reducedMotion }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, isMobile ? 8.8 : 6.4));
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_state, delta) => {
    const baseZ = isMobile ? 8.8 : 6.4;
    const scrollZ = baseZ - scrollProgress * 2.2;
    const scrollY = -scrollProgress * 2.6;
    const scrollX = Math.sin(scrollProgress * Math.PI) * (isMobile ? 0.35 : 0.75);

    const parallaxX = reducedMotion ? 0 : pointer.x * (isMobile ? 0.25 : 0.55);
    const parallaxY = reducedMotion ? 0 : pointer.y * (isMobile ? 0.18 : 0.35);

    targetPos.current.set(scrollX + parallaxX, scrollY + parallaxY, scrollZ);

    const damp = reducedMotion ? 1 : Math.min(1, delta * 3.5);
    camera.position.lerp(targetPos.current, damp);

    lookTarget.current.set(scrollX * 0.25, scrollY * 0.65, 0);
    camera.lookAt(lookTarget.current);
  });

  return null;
}
