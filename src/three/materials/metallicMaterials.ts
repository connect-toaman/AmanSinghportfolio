import * as THREE from 'three';

export const materialPresets = {
  obsidianMetal: {
    color: new THREE.Color('#0c0c0f'),
    metalness: 0.92,
    roughness: 0.24,
  },
  brushedSilver: {
    color: new THREE.Color('#c8cad2'),
    metalness: 0.96,
    roughness: 0.18,
  },
  graphiteMatte: {
    color: new THREE.Color('#18181c'),
    metalness: 0.55,
    roughness: 0.62,
  },
  architecturalGlass: {
    color: new THREE.Color('#e8e9ed'),
    metalness: 0.1,
    roughness: 0.08,
    transparent: true,
    opacity: 0.28,
  },
} as const;
