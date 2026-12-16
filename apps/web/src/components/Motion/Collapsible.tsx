'use client';

import { type ReactNode, useState } from 'react';
import * as styles from './Collapsible.css';

/** 처음 펼칠 때 렌더링하고, 닫을 때는 내용을 유지해 높이가 자연스럽게 줄어든다. */
export const Collapsible = ({
  open,
  children,
  id,
  className,
  lazy = true,
}: {
  open: boolean;
  children: ReactNode;
  id?: string;
  className?: string;
  lazy?: boolean;
}) => {
  const [rendered, setRendered] = useState(open || !lazy);
  if (open && !rendered) {
    setRendered(true);
  }
  return (
    <div
      id={id}
      className={[styles.region, className].filter(Boolean).join(' ')}
      data-open={open}
      data-collapsible
      inert={!open}
      aria-hidden={!open}
    >
      <div className={styles.inner}>{rendered && children}</div>
    </div>
  );
};
