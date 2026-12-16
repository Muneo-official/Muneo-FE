import * as styles from './ProcessSection.css';

export const IssueCounts = ({ counts }: { counts: { 누락: number; 불분명: number; 중복: number } }) => (
  <span className={styles.issueCounts}>
    {(['누락', '불분명', '중복'] as const).map((status) =>
      counts[status] > 0 ? (
        <span key={status} className={styles.issueBadge[status]}>
          {status} {counts[status]}건
        </span>
      ) : null
    )}
    {counts.누락 + counts.불분명 + counts.중복 === 0 && <span className={styles.noIssues}>확인 필요 항목 없음</span>}
  </span>
);
