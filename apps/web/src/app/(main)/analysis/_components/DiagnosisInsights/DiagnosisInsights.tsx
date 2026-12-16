'use client';

import { Button } from '@muneo/design-system';
import { useState } from 'react';
import { LockedArea, LockedBar } from '@/components/Locked/Locked';
import { buildInsights } from '../../_lib/buildInsights';
import { diagnosisTitle } from '../../_lib/diagnosisDisplay';
import { type DiagnosisResult } from '../../_types/analysis.types';
import * as styles from './DiagnosisInsights.css';

interface DiagnosisInsightsLock {
  /** 잠긴 공정에 있는 확인 항목 수 */
  hiddenCount: number;
  loginHref: string;
}

export const DiagnosisInsights = ({ result, lock }: { result: DiagnosisResult; lock?: DiagnosisInsightsLock }) => {
  const insights = buildInsights(result);
  const { priorities, questions } = insights;
  const hiddenCount = lock?.hiddenCount ?? 0;
  const total = insights.total + hiddenCount;
  const [copyStatus, setCopyStatus] = useState('');
  const [showCopyText, setShowCopyText] = useState(false);

  const copyQuestions = async () => {
    try {
      await navigator.clipboard.writeText(
        `견적서 확인 요청\n\n${questions}\n\n확인한 범위와 금액을 견적서에 반영해 주세요.`
      );
      setCopyStatus('');
      setShowCopyText(false);
    } catch {
      setShowCopyText(true);
      setCopyStatus('아래 질문을 선택해 직접 복사해 주세요.');
    }
  };

  return (
    <section className={styles.card} aria-label="요약">
      <div className={styles.header}>
        <span className={styles.eyebrow}>요약</span>
        {insights.total > 0 && (
          <Button variant="outlineSecondary" onClick={copyQuestions}>
            업체에 보낼 질문 복사
          </Button>
        )}
      </div>
      <h2 className={styles.title}>
        {total > 0 ? `${total}개 항목을 업체와 확인해 주세요` : '이번 진단에서 확인이 필요한 항목은 발견되지 않았어요'}
      </h2>
      <p className={styles.description}>
        {total > 0
          ? '빠진 비용, 모호한 내역, 겹치는 비용을 확인했어요. 아래 질문으로 업체에 확인해 보세요.'
          : '계약 전에는 공사 범위, 사용할 자재, 추가 비용 조건을 한 번 더 확인해 주세요.'}
      </p>
      {(priorities.length > 0 || hiddenCount > 0) && (
        <ol className={styles.list}>
          {priorities.map((item) => (
            <li key={item.id} className={styles.item}>
              <span className={styles.eyebrow}>
                {item.processName} · {item.status}
              </span>
              <h3 className={styles.itemTitle}>{diagnosisTitle(item) || '상세 내용 확인'}</h3>
              <p className={styles.description}>{item.question}</p>
              <a
                className={styles.link}
                href={`#diagnosis-item-${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  const header = document.getElementById(`process-toggle-${item.sectionId}`);
                  if (header?.getAttribute('aria-expanded') === 'false') {
                    header.click();
                  }
                  requestAnimationFrame(() => {
                    const target = document.getElementById(`diagnosis-item-${item.id}`);
                    target?.scrollIntoView({ block: 'center' });
                    target?.focus({ preventScroll: true });
                  });
                }}
              >
                진단 근거 보기
              </a>
            </li>
          ))}
          {lock && hiddenCount > 0 && (
            <li>
              <LockedArea href={lock.loginHref} label={`로그인하고 나머지 ${hiddenCount}개 확인 항목 보기`}>
                <span className={styles.item}>
                  <span className={styles.eyebrow}>
                    {priorities.length + 1}. <LockedBar width="6em" />
                  </span>
                  <span className={styles.itemTitle}>
                    <LockedBar width="40%" />
                  </span>
                  <span className={styles.description}>
                    <LockedBar width="65%" />
                  </span>
                </span>
              </LockedArea>
            </li>
          )}
        </ol>
      )}
      {copyStatus && (
        <p role="status" className={styles.description}>
          {copyStatus}
        </p>
      )}
      {showCopyText && (
        <textarea
          className={styles.copyText}
          aria-label="업체에 보낼 질문"
          readOnly
          value={questions}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </section>
  );
};
