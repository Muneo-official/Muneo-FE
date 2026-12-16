'use client';

import { motion } from '@muneo/design-system';
import { type ReactNode, useEffect, useRef } from 'react';

/** 본문은 SSR에서도 보인다. 화면에 들어올 때 한 번만, 작은 거리로 등장시킨다. */
export const Reveal = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!element || preference.matches || !window.IntersectionObserver || !element.animate) {
      return;
    }
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }
        observer.disconnect();
        animation = element.animate(
          [
            { opacity: 0, transform: 'translateY(18px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 520, easing: motion.ease }
        );
      },
      { threshold: 0.08 }
    );
    observer.observe(element);
    const stop = () => {
      if (preference.matches) {
        observer.disconnect();
        animation?.cancel();
      }
    };
    preference.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      animation?.cancel();
      preference.removeEventListener('change', stop);
    };
  }, []);
  return (
    <div ref={ref} data-reveal>
      {children}
    </div>
  );
};
