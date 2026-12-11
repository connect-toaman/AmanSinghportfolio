import Lenis from 'lenis';
import { gsap, ScrollTrigger, initGsap } from '@/animations/gsapConfig';

export function initLenis(reducedMotion: boolean): () => void {
  if (typeof window === 'undefined' || reducedMotion) {
    return () => {};
  }

  initGsap();

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
