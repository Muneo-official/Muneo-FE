import { TriangleWarningIcon } from '@muneo/design-system';
import { TransitionLink } from '@/components/TransitionLink';
import { ScrollIndicator } from './ScrollIndicator';
import { StartActions } from '../StartActions/StartActions';
import * as styles from './HeroSection.css';

export const HeroSection = () => (
  <section className={styles.section} aria-labelledby="hero-headline" data-testid="hero-section">
    <div className={styles.container}>
      <div className={styles.row}>
        <div className={styles.left}>
          <p className={styles.eyebrow}>계약 전 확인하는 인테리어 견적</p>
          <h1 id="hero-headline" className={styles.headline}>
            <span>계약하고 나서,</span>
            <span className={styles.headlineAccent}>추가금에 놀라지 않도록.</span>
          </h1>
          <p className={styles.description}>
            견적서에서 빠진 비용과 모호한 내역,
            <br />
            문어가 확인할 질문까지 정리해요.
          </p>
          <StartActions position="hero" />
        </div>
        <figure className={styles.previewCard}>
          <figcaption className={styles.previewHeader}>
            <span>견적서 진단 결과</span>
            <span className={styles.exampleBadge}>예시</span>
          </figcaption>
          <p className={styles.documentLabel}>예시 업체 · 32평 아파트</p>
          <div className={styles.reportSummary}>
            <div className={styles.summaryMissing}>
              <span>누락</span>
              <strong>1건</strong>
            </div>
            <div className={styles.summaryUnclear}>
              <span>불분명</span>
              <strong>0건</strong>
            </div>
            <div className={styles.summaryDuplicate}>
              <span>중복</span>
              <strong>0건</strong>
            </div>
          </div>
          <div className={styles.document}>
            <span className={styles.documentLabel}>견적서에 적힌 내용</span>
            <p className={styles.documentTitle}>철거 공사</p>
            <p className={styles.documentText}>기존 마감재 철거 및 현장 정리</p>
          </div>
          <div className={styles.finding}>
            <span className={styles.findingLabel}>
              <TriangleWarningIcon width={18} height={18} aria-hidden="true" />
              누락 확인 필요
            </span>
            <h2 className={styles.findingTitle}>폐기물 처리비가 포함되어 있나요?</h2>
            <p className={styles.findingText}>견적서에 폐기물 처리 비용이 빠져 있어요.</p>
          </div>
          <div className={styles.question}>
            <span className={styles.questionLabel}>업체에는 이렇게 물어보세요</span>
            <p>“폐기물 운반과 처리 비용까지 포함된 금액인가요?”</p>
          </div>
          <div className={styles.previewFooter}>
            <p>이해를 돕기 위한 예시예요.</p>
            <TransitionLink href="/preview/diagnosis" className={styles.previewLink}>
              진단 보고서 전체 보기
            </TransitionLink>
          </div>
        </figure>
      </div>
      <p className={styles.subHeadline}>가견적서 생성부터 견적서 리스크 진단까지 한 곳에서</p>
    </div>
    <ScrollIndicator />
  </section>
);
