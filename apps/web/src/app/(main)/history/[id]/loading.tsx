import { CachedHistoryDetail } from '../_components/CachedHistoryDetail';
import * as styles from './page.css';

export default function Loading() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CachedHistoryDetail />
      </div>
    </div>
  );
}
