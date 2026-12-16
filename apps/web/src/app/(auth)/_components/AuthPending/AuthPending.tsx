import { Logo } from '@muneo/design-system';
import * as styles from './AuthPending.css';

export const AuthProgressCard = ({
  complete = false,
  destination = '/home',
  embedded = false,
}: {
  complete?: boolean;
  destination?: string;
  embedded?: boolean;
}) => {
  const message = destination.startsWith('/analysis/trial')
    ? '확인하던 진단 결과를 열고 있어요.'
    : destination.startsWith('/estimate/trial')
      ? '만들어 둔 가견적서를 열고 있어요.'
      : destination === '/home'
        ? '대시보드를 준비하고 있어요.'
        : '이어서 보던 화면을 준비하고 있어요.';
  return (
    <div
      className={`${styles.card}${embedded ? ` ${styles.embedded}` : ''}`}
      role="status"
      aria-live="polite"
      data-auth-progress
    >
      <Logo width={112} height={36} aria-label="문어" />
      <div className={styles.emblem} aria-hidden="true">
        {complete ? (
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path
              d="m8 16 5.5 5.5L24 11"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <span className={styles.spinner} />
        )}
      </div>
      <div className={styles.copy}>
        <h2 className={styles.title}>{complete ? '로그인했어요' : '문어에 연결하고 있어요'}</h2>
        <p className={styles.description}>{message}</p>
      </div>
      <div className={styles.preview} aria-hidden="true">
        <div className={styles.previewHeading} />
        <div className={styles.previewCards}>
          <div className={styles.previewCard}>
            <span />
            <span />
          </div>
          <div className={styles.previewCard}>
            <span />
            <span />
          </div>
        </div>
        <div className={styles.previewRow} />
        <div className={styles.previewRow} />
      </div>
      <div className={styles.dots} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
};

export const AuthPending = (props: Parameters<typeof AuthProgressCard>[0]) => (
  <main className={styles.page}>
    <AuthProgressCard {...props} />
  </main>
);
