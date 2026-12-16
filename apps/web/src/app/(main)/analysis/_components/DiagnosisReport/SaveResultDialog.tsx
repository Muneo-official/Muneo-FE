'use client';

import { Button, enterMotion, useExitAnimation } from '@muneo/design-system';
import { useEffect, useRef, useState } from 'react';
import { TransitionLink } from '@/components/TransitionLink';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { DiagnosisFeedback, getFeedbackMode } from '../DiagnosisFeedback/DiagnosisFeedback';
import * as styles from './SaveResultDialog.css';

export const SaveResultDialog = ({
  reportId,
  onClose,
  onNewAnalysis,
}: {
  reportId: string;
  onClose: () => void;
  onNewAnalysis: () => void;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const exit = useExitAnimation(dialogRef);
  const [phase, setPhase] = useState(getFeedbackMode() === 'disabled' ? 'complete' : 'feedback');
  useBodyScrollLock(true);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const dismiss = () => (phase === 'feedback' ? setPhase('complete') : exit(onClose));

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="save-result-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
    >
      <button
        type="button"
        className={styles.close}
        aria-label={phase === 'feedback' ? '피드백 건너뛰기' : '닫기'}
        onClick={dismiss}
      >
        ×
      </button>
      <div key={phase} className={`${styles.content} ${enterMotion}`}>
        <span className={styles.check} aria-hidden="true">
          ✓
        </span>
        <h2 ref={titleRef} tabIndex={-1} id="save-result-title" className={styles.title}>
          진단 결과를 저장했어요
        </h2>
        {phase === 'feedback' ? (
          <>
            <DiagnosisFeedback reportId={reportId} onSubmitted={() => setPhase('complete')} />
            <Button variant="outlineSecondary" onClick={() => setPhase('complete')}>
              다음에 할게요
            </Button>
          </>
        ) : (
          <>
            <p className={styles.description}>분석 이력에서 언제든 다시 확인할 수 있어요.</p>
            <div className={styles.actions}>
              <Button
                variant="outlineSecondary"
                className={styles.action}
                onClick={() => {
                  exit(() => {
                    onClose();
                    onNewAnalysis();
                  });
                }}
              >
                다른 견적서 진단
              </Button>
              <Button as={TransitionLink} href={`/history/${encodeURIComponent(reportId)}`} className={styles.action}>
                저장한 결과 보기
              </Button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};
