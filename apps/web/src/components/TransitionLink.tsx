'use client';

import Link, { type LinkProps } from 'next/link';
import { type AnchorHTMLAttributes, createContext, forwardRef, useContext } from 'react';
import { canAnimateNavigation, useViewTransitionRouter } from '@/hooks/useViewTransitionRouter';

type TransitionLinkProps = LinkProps & AnchorHTMLAttributes<HTMLAnchorElement> & { viewTransition?: boolean };
const TransitionPendingContext = createContext(false);
export const useTransitionPending = () => useContext(TransitionPendingContext);

export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(
  ({ viewTransition = true, onNavigate, href, children, ...props }, ref) => {
    const { push, pending } = useViewTransitionRouter();
    return (
      <Link
        ref={ref}
        href={href}
        {...props}
        onNavigate={(event) => {
          let prevented = false;
          onNavigate?.({
            preventDefault: () => {
              prevented = true;
              event.preventDefault();
            },
          });
          // onNavigate는 새 탭·다운로드·외부 링크 클릭에는 호출되지 않는다.
          if (prevented || !viewTransition || typeof href !== 'string' || props.as || !canAnimateNavigation(href)) {
            return;
          }
          event.preventDefault();
          push(href, { replace: props.replace, scroll: props.scroll });
        }}
      >
        <TransitionPendingContext.Provider value={pending}>{children}</TransitionPendingContext.Provider>
      </Link>
    );
  }
);
TransitionLink.displayName = 'TransitionLink';
