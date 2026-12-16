import { CircleWarningIcon } from '@muneo/design-system';
import { type DiagnosisStatus } from '@/api/analyze';
import { LockedBar } from '@/components/Locked/Locked';
import { diagnosisTitle, distinctDescription } from '../../_lib/diagnosisDisplay';
import { type DiagnosisItemData } from '../../_types/analysis.types';
import * as styles from './DiagnosisItem.css';

const STATUS_STYLES = {
  정상: { badge: styles.badgeNormal, actionNote: styles.actionNoteInfo },
  누락: { badge: styles.badgeMissing, actionNote: styles.actionNoteDanger },
  중복: { badge: styles.badgeInsufficient, actionNote: styles.actionNoteInfo },
  불분명: { badge: styles.badgeUnclear, actionNote: styles.actionNoteWarning },
} satisfies Record<DiagnosisStatus, { badge: string; actionNote: string }>;

interface DiagnosisItemProps {
  item: DiagnosisItemData;
}

export const DiagnosisItem = ({ item }: DiagnosisItemProps) => {
  const style = STATUS_STYLES[item.status];

  return (
    <div id={`diagnosis-item-${item.id}`} tabIndex={-1} className={styles.item}>
      <span className={`${styles.badge} ${style.badge}`}>{item.status}</span>
      <div className={styles.texts}>
        <span className={styles.title}>{diagnosisTitle(item)}</span>
        {distinctDescription(item) && <span className={styles.description}>{distinctDescription(item)}</span>}
        {item.actionNote && (
          <span className={`${styles.actionNote} ${style.actionNote}`}>
            <CircleWarningIcon width={16} height={16} />
            {item.actionNote}
          </span>
        )}
      </div>
    </div>
  );
};

/** 잠긴 공정의 빈 자리. 상태 배지만 실제 건수에 맞추고 글자는 막대로 대신한다. */
export const DiagnosisItemPlaceholder = ({ status }: { status: DiagnosisStatus }) => (
  <div className={styles.item}>
    <span className={`${styles.badge} ${STATUS_STYLES[status].badge}`}>{status}</span>
    <div className={styles.texts}>
      <span className={styles.title}>
        <LockedBar width="38%" />
      </span>
      <span className={styles.placeholderLine}>
        <LockedBar width="62%" />
      </span>
    </div>
  </div>
);
