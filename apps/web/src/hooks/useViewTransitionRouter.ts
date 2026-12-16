'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

interface NavigateOptions {
  replace?: boolean;
  scroll?: boolean;
}

export const canAnimateNavigation = (href: string) => {
  if (
    typeof document.startViewTransition !== 'function' ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return false;
  }
  const target = new URL(href, window.location.href);
  return target.origin === window.location.origin && target.pathname !== window.location.pathname;
};

/** 목적지 렌더 또는 링크 언마운트까지 기다린 뒤 새 화면을 캡처한다. */
export const useViewTransitionRouter = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, setPending] = useState(false);
  const pendingResolveRef = useRef<(() => void) | null>(null);
  const generation = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const settlePending = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = null;
    const resolve = pendingResolveRef.current;
    pendingResolveRef.current = null;
    resolve?.();
    setPending(false);
  }, []);

  useEffect(() => {
    settlePending();
  }, [pathname, settlePending]);
  useEffect(
    () => () => {
      generation.current += 1;
      settlePending();
    },
    [settlePending]
  );

  const push = useCallback(
    (href: string, options: NavigateOptions = {}) => {
      const navigate = () =>
        options.replace
          ? router.replace(href, { scroll: options.scroll })
          : options.scroll === undefined
            ? router.push(href)
            : router.push(href, { scroll: options.scroll });
      if (!canAnimateNavigation(href)) {
        navigate();
        return;
      }
      settlePending();
      const id = ++generation.current;
      setPending(true);
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            if (id !== generation.current) {
              resolve();
              return;
            }
            pendingResolveRef.current = resolve;
            // 느린 요청·리다이렉트에서도 스냅샷이 화면을 붙잡지 않도록 상한을 둔다.
            timeoutRef.current = setTimeout(settlePending, 900);
            navigate();
          })
      );
      const settleCurrent = () => {
        if (id === generation.current) {
          settlePending();
        }
      };
      void transition.ready.catch(settleCurrent);
      void transition.finished.catch(settleCurrent);
    },
    [router, settlePending]
  );

  const prefetch = useCallback(
    (href: string) => {
      router.prefetch(href);
    },
    [router]
  );
  return { push, prefetch, pending };
};
