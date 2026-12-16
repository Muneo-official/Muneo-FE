'use client';

import { type RefObject, useCallback, useEffect, useRef } from 'react';
import { motion } from '../styles/motion';

/** 닫힘 모션 동안 포커스와 DOM을 유지하고, 완료된 뒤에만 닫기 동작을 실행한다. */
export const useExitAnimation = (ref: RefObject<HTMLElement | null>) => {
  const current = useRef<Animation | null>(null);
  useEffect(() => {
    // isOpen으로 DOM만 교체하는 모달도 다시 열었을 때 정상적으로 닫을 수 있다.
    if (current.current && (current.current.effect as KeyframeEffect | null)?.target !== ref.current) {
      current.current.cancel();
      current.current = null;
    }
  });
  useEffect(
    () => () => {
      current.current?.cancel();
      current.current = null;
    },
    []
  );
  return useCallback(
    (onComplete: () => void) => {
      if (current.current) {
        return;
      }
      const element = ref.current;
      if (!element?.animate || window.matchMedia?.(motion.reduce).matches) {
        onComplete();
        return;
      }
      const animation = element.animate(
        [
          { opacity: 1, transform: 'translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateY(8px) scale(0.985)' },
        ],
        { duration: 160, easing: motion.exit, fill: 'forwards' }
      );
      current.current = animation;
      void animation.finished.then(
        () => {
          if (current.current !== animation) {
            return;
          }
          onComplete();
        },
        () => {
          if (current.current === animation) {
            current.current = null;
          }
        }
      );
    },
    [ref]
  );
};
