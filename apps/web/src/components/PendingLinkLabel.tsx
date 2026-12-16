'use client';

import { useLinkStatus } from 'next/link';
import { type ReactNode } from 'react';
import { useTransitionPending } from './TransitionLink';

export const PendingLinkLabel = ({ children }: { children: ReactNode }) => {
  const { pending: linkPending } = useLinkStatus();
  const transitionPending = useTransitionPending();
  const pending = linkPending || transitionPending;
  return (
    <span aria-live="polite" aria-busy={pending}>
      {pending ? '화면 여는 중…' : children}
    </span>
  );
};
