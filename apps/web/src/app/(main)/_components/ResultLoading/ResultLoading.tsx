import * as bone from '../../home/loading.css';
import * as styles from './ResultLoading.css';

export const ResultLoading = ({
  kind,
  embedded = false,
}: {
  kind: 'analysis' | 'estimate' | 'history';
  embedded?: boolean;
}) => (
  <div className={`${styles.page}${embedded ? ` ${styles.embedded}` : ''}`} aria-busy="true" data-result-loading>
    <div className={styles.content}>
      <div className={styles.heading} role="status">
        <span className={styles.indicator} aria-hidden="true" />
        <h1 className={styles.title}>
          {kind === 'analysis'
            ? '진단 결과를 열고 있어요'
            : kind === 'estimate'
              ? '가견적서를 열고 있어요'
              : '저장한 결과를 열고 있어요'}
        </h1>
        <p className={styles.description}>잠시만 기다려 주세요. 전체 결과를 준비하고 있어요.</p>
      </div>
      <div className={styles.summary} aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <div key={index} className={styles.card}>
            <div className={bone.eyebrow} />
            <div className={bone.cardTitle} />
          </div>
        ))}
      </div>
      <div className={styles.details} aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <div key={index} className={styles.detail}>
            <div className={bone.cardTitle} />
            <div className={bone.shortLine} />
          </div>
        ))}
      </div>
    </div>
  </div>
);
