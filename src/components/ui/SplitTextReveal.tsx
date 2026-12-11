import { useEffect, useRef, type ElementType } from 'react';
import { gsap, initGsap } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SplitTextRevealProps {
  children: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}

export function SplitTextReveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
}: SplitTextRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    initGsap();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, reducedMotion]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
