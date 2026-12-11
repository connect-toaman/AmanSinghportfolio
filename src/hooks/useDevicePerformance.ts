import { useEffect, useState } from 'react';
import type { PerformanceTier } from '@/types/portfolio';

interface DevicePerformance {
  tier: PerformanceTier;
  dpr: [number, number];
  isMobile: boolean;
  particleCount: number;
}

export function useDevicePerformance(): DevicePerformance {
  const [perf, setPerf] = useState<DevicePerformance>(() => computePerformance());

  useEffect(() => {
    const onResize = () => setPerf(computePerformance());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return perf;
}

function computePerformance(): DevicePerformance {
  if (typeof window === 'undefined') {
    return { tier: 'high', dpr: [1, 2], isMobile: false, particleCount: 160 };
  }

  const width = window.innerWidth;
  const isMobile = width < 768;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;

  if (cores <= 2 || memory <= 2) {
    return { tier: 'low', dpr: [1, 1.25], isMobile, particleCount: 45 };
  }

  if (isMobile || cores <= 4 || memory <= 4) {
    return { tier: 'medium', dpr: [1, 1.5], isMobile, particleCount: 90 };
  }

  return { tier: 'high', dpr: [1, 2], isMobile, particleCount: 160 };
}
