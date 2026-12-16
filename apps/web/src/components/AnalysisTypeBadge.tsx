import { DellSquareIcon, SearchIcon } from '@muneo/design-system';
import * as styles from './AnalysisTypeBadge.css';

export const AnalysisTypeBadge = ({ label }: { label: string }) => {
  const risk = label === '리스크 진단';
  return (
    <span className={risk ? styles.risk : styles.estimate}>
      {risk ? (
        <SearchIcon width={18} height={18} aria-hidden="true" />
      ) : (
        <DellSquareIcon width={18} height={18} aria-hidden="true" />
      )}
      {label}
    </span>
  );
};
