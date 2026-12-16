import { Logo } from '@muneo/design-system';
import HomeLoading from '../../home/loading';
import * as layout from '../../layout.css';
import * as styles from './MainShellLoading.css';

export const MainShellLoading = () => (
  <div className={layout.wrapper} aria-busy="true" data-app-shell-loading>
    <aside className={styles.sidebar} aria-hidden="true">
      <Logo width={99} height={32} />
      <div className={styles.nav}>
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} className={styles.item} />
        ))}
      </div>
      <div className={styles.account} />
    </aside>
    <div className={layout.main}>
      <HomeLoading />
    </div>
  </div>
);
