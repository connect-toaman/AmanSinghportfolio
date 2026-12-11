import { gsap, initGsap } from '@/animations/gsapConfig';

export function createSectionReveal(
  container: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!container || reducedMotion) return () => {};

  initGsap();

  const ctx = gsap.context(() => {
    const targets = container.querySelectorAll<HTMLElement>('[data-reveal]');
    targets.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}
