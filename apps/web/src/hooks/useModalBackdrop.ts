'use client';

import { useExitAnimation } from '@muneo/design-system';
import { useCallback, useEffect, useRef } from 'react';
import { useBodyScrollLock } from './useBodyScrollLock';
import { useFocusTrap } from './useFocusTrap';

export const useModalBackdrop = (onClose: () => void) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const mouseDownTarget = useRef<EventTarget | null>(null);

  const exit = useExitAnimation(dialogRef);
  const dismiss = useCallback(() => exit(onClose), [exit, onClose]);

  useBodyScrollLock(true);
  useFocusTrap(dialogRef, true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [dismiss]);

  const backdropProps = {
    onMouseDown: (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        mouseDownTarget.current = e.target;
      }
    },
    onClick: (e: React.MouseEvent) => {
      if (mouseDownTarget.current === e.currentTarget && e.target === e.currentTarget) {
        dismiss();
      }
    },
  };

  return { dialogRef, backdropProps, dismiss };
};
