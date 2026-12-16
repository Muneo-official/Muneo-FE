import * as styles from './loading.css';
import * as page from './page.css';

const HomeLoading = () => (
  <div className={page.page} aria-busy="true" data-dashboard-loading>
    <p role="status" className={styles.srOnly}>
      대시보드를 준비하고 있어요.
    </p>
    <div className={page.content} aria-hidden="true">
      <div className={page.greetingSection}>
        <div className={styles.title} />
        <div className={styles.subtitle} />
      </div>
      <div className={page.actions}>
        {[0, 1].map((index) => (
          <div key={index} className={page.actionCard}>
            <div className={styles.eyebrow} />
            <div className={styles.cardTitle} />
            <div className={styles.line} />
            <div className={styles.shortLine} />
          </div>
        ))}
      </div>
      <div className={styles.table}>
        <div className={styles.cardTitle} />
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className={styles.row}>
            <span className={styles.cell} />
            <span className={styles.cell} />
            <span className={styles.cell} />
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default HomeLoading;
