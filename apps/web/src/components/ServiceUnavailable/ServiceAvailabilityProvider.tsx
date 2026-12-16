'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { SERVICE_UNAVAILABLE_EVENT } from '@/lib/serviceAvailability';
import { ServiceUnavailable } from './ServiceUnavailable';
import * as styles from './ServiceUnavailable.css';

export const ServiceAvailabilityProvider = ({ children }: { children: ReactNode }) => {
  const [unavailable, setUnavailable] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useBodyScrollLock(unavailable);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (unavailable) {
      dialog?.showModal();
    }
    return () => dialog?.close();
  }, [unavailable]);

  useEffect(() => {
    const show = () => setUnavailable(true);
    window.addEventListener(SERVICE_UNAVAILABLE_EVENT, show);
    return () => window.removeEventListener(SERVICE_UNAVAILABLE_EVENT, show);
  }, []);

  return (
    <>
      <div inert={unavailable || undefined}>{children}</div>
      {unavailable && (
        <dialog
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-unavailable-title"
          className={styles.overlay}
          onCancel={(event) => {
            event.preventDefault();
            setUnavailable(false);
          }}
        >
          <ServiceUnavailable onDismiss={() => setUnavailable(false)} onRecovered={() => setUnavailable(false)} />
        </dialog>
      )}
    </>
  );
};
