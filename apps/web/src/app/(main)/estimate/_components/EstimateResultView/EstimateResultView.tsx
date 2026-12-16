'use client';

import { CaretDownSmIcon } from '@muneo/design-system';
import { type ReactNode, useState } from 'react';
import { type EstimateGenerateRequest, type EstimateResultData } from '@/api/estimate';
import { verifiedEstimateResult } from '@/api/estimate/verifiedResult';
import { type EstimateLockedProcess } from '@/api/trial';
import { LockedArea, LockedBar, LockedValue } from '@/components/Locked/Locked';
import { Collapsible } from '@/components/Motion/Collapsible';
import { formatEstimateRange as formatRange, groupEstimateItems } from '../../_utils/resultDisplay';
import * as styles from '../Step5EstimateReview/Step5EstimateReview.css';

const SELECTION_ONLY_KO = new Set(['전기/조명', '목공', '도장', '마감/공과잡비', '창호', '도어', '필름', '가구']);

/** 잠긴 금액 자리에 흐리게 깔 가짜 값. 실제 금액과 무관하다. */
const MAX_LOCKED_ROWS = 3;
const LOCKED_NAME_WIDTHS = ['72%', '56%', '64%'];

/** 비회원 체험 결과처럼 대표 공정만 공개할 때 넘긴다. */
export interface EstimateResultLock {
  lockedProcesses: EstimateLockedProcess[];
  loginHref: string;
}

// ─────────── 아코디언 아이템 ───────────

interface ProcessEstimateDisplay {
  processName: string;
  totalRange: string;
  items: ReturnType<typeof groupEstimateItems>;
  insufficientData: boolean;
  siteReason?: string;
}

const AccordionItem = ({ estimate }: { estimate: ProcessEstimateDisplay }) => {
  const [isOpen, setIsOpen] = useState(estimate.items.length > 0 || Boolean(estimate.siteReason));
  const hasRefData = estimate.items.some((item) => item.entries.some((entry) => (entry.등장_사례_수 ?? 0) > 0));

  return (
    <div className={styles.accordionItemWrapper}>
      <button
        type="button"
        className={styles.accordionHeader}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className={styles.accordionHeaderLeft}>
          <span className={`${styles.accordionArrow}${isOpen ? ` ${styles.accordionArrowOpen}` : ''}`}>
            <CaretDownSmIcon width={24} height={24} />
          </span>
          <span className={styles.accordionTitle}>{estimate.processName} 공사</span>
        </div>
        <span className={styles.accordionAmount}>{estimate.totalRange}</span>
      </button>

      <Collapsible open={isOpen} className={styles.accordionBody} lazy={false}>
        {estimate.siteReason && <p className={styles.emptyNote}>{estimate.siteReason}</p>}
        {estimate.items.length > 0 ? (
          <div className={styles.accordionContent}>
            <div className={hasRefData ? styles.accordionTableHeader : styles.accordionTableHeaderNoRef}>
              <span>항목</span>
              <span>예상 범위</span>
              {hasRefData && <span>참고한 견적 건수</span>}
            </div>
            <div className={styles.accordionDivider} />

            {estimate.items.map((item) => (
              <div key={item.name} className={styles.accordionRow}>
                <div className={hasRefData ? styles.accordionRowContent : styles.accordionRowContentNoRef}>
                  <span>{item.name}</span>
                  <span className={styles.itemValues}>
                    {item.entries.map((entry, index) => (
                      <span key={index}>{formatRange(entry.amount_range.최소, entry.amount_range.최대)}</span>
                    ))}
                  </span>
                  {hasRefData && (
                    <span className={styles.itemValues}>
                      {item.entries.map((entry, index) => (
                        <span
                          key={index}
                          className={(entry.등장_사례_수 ?? 0) >= 5 ? styles.refCountGreen : styles.refCountOrange}
                        >
                          {entry.등장_사례_수 == null ? '별도 산정' : `${entry.등장_사례_수}건`}
                        </span>
                      ))}
                    </span>
                  )}
                </div>
                <div className={styles.accordionItemDivider} />
              </div>
            ))}
          </div>
        ) : !estimate.siteReason ? (
          <p className={styles.emptyNote}>
            {estimate.insufficientData ? '참고할 사례가 부족해 금액을 산출하지 못했어요.' : '상세 항목 준비 중입니다.'}
          </p>
        ) : null}
      </Collapsible>
    </div>
  );
};

const LockedAccordionItem = ({ process, loginHref }: { process: EstimateLockedProcess; loginHref: string }) => {
  const [isOpen, setIsOpen] = useState(true);
  const rowCount = Math.min(Math.max(process.itemCount, 1), MAX_LOCKED_ROWS);

  return (
    <div className={styles.accordionItemWrapper}>
      <button
        type="button"
        className={styles.accordionHeader}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <div className={styles.accordionHeaderLeft}>
          <span className={`${styles.accordionArrow}${isOpen ? ` ${styles.accordionArrowOpen}` : ''}`}>
            <CaretDownSmIcon width={24} height={24} />
          </span>
          <span className={styles.accordionTitle}>{process.name} 공사</span>
        </div>
        <LockedValue className={styles.accordionAmount} />
      </button>

      <Collapsible open={isOpen} className={styles.accordionBody} lazy={false}>
        <LockedArea href={loginHref} label={`로그인하고 ${process.name} 세부 견적 보기`}>
          <div className={styles.accordionContent}>
            <div className={styles.accordionTableHeader}>
              <span>항목</span>
              <span>예상 범위</span>
              <span>참고한 견적 건수</span>
            </div>
            <div className={styles.accordionDivider} />
            {LOCKED_NAME_WIDTHS.slice(0, rowCount).map((width) => (
              <div key={width} className={styles.accordionRow}>
                <div className={styles.accordionRowContent}>
                  <span>
                    <LockedBar width={width} />
                  </span>
                  <span>
                    <LockedBar width="7em" />
                  </span>
                  <span>
                    <LockedBar width="2em" />
                  </span>
                </div>
                <div className={styles.accordionItemDivider} />
              </div>
            ))}
          </div>
        </LockedArea>
      </Collapsible>
    </div>
  );
};

// ─────────── 총 견적 배너 ───────────

const TotalBanner = ({ result, lock }: { result: EstimateResultData; lock?: EstimateResultLock }) => {
  const total = result.총_견적_범위;
  return (
    <div className={styles.totalBanner}>
      <div className={styles.bannerLeft}>
        <span className={styles.bannerSubtitle}>총 예상 견적 범위 (부가세 별도)</span>
        {total ? (
          <span className={styles.bannerAmount}>{formatRange(total.최소, total.최대)}</span>
        ) : lock && !Object.keys(result.현장_견적_필요 ?? {}).length ? (
          <LockedValue width="8em" className={styles.bannerAmount} />
        ) : (
          <span className={styles.bannerPending}>현장 견적 확인 후 총액 안내</span>
        )}
      </div>
      {result.참고_사례_수 > 0 && <span className={styles.bannerRef}>참고한 견적 {result.참고_사례_수}건</span>}
    </div>
  );
};

// ─────────── 공정별 합산 테이블 ───────────

const ProcessTotalTable = ({ result, lock }: { result: EstimateResultData; lock?: EstimateResultLock }) => {
  const ranges = result.공종별_단가_범위;
  // 잠금 모드에서는 공개된 공정만 금액이 오므로, 선택 순서대로 잠긴 공정 자리도 함께 그린다.
  const site = result.현장_견적_필요 ?? {};
  const names = [...new Set([...result.선택_공종, ...Object.keys(ranges)])];
  const rows = names
    .filter((name) => ranges[name] || site[name] || lock?.lockedProcesses.some((p) => p.name === name && p.priced))
    .map((name) => ({
      name,
      range: site[name] ? '현장 견적 필요' : ranges[name] ? formatRange(ranges[name].최소, ranges[name].최대) : null,
    }));
  const total = result.총_견적_범위;

  return (
    <div className={styles.processTotal}>
      <span className={styles.processTotalTitle}>공정별 합산</span>
      <div className={styles.processTotalTable}>
        <div className={styles.tableRows}>
          <div className={styles.tableHeader}>
            <span className={styles.tableHeaderCell}>공정</span>
            <span className={styles.tableHeaderCell}>범위</span>
          </div>
          {rows.map((row) => (
            <div key={row.name} className={styles.tableRow}>
              <div className={styles.tableRowContent}>
                <span>{row.name}</span>
                {row.range ? <span>{row.range}</span> : <LockedValue />}
              </div>
              <div className={styles.tableDivider} />
            </div>
          ))}
        </div>
        <div className={styles.totalRow}>
          <div className={styles.totalDivider} />
          <div className={styles.totalContent}>
            <span className={styles.totalLabel}>공사 조건을 반영한 총액</span>
            {total ? (
              <span className={styles.totalValue}>{formatRange(total.최소, total.최대)}</span>
            ) : lock && !Object.keys(site).length ? (
              <LockedValue className={styles.totalValue} />
            ) : (
              <span className={styles.totalValue}>현장 견적 필요</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────── 입력 요약 패널 (좌측) ───────────

interface SummaryPanelProps {
  regionLabel: string;
  spaceLabel: string;
  areaLabel: string;
  roomLabel: string;
  buildingAgeLabel: string;
  materialGradeLabel: string;
  inputDetails: Array<{ label: string; value: string }>;
  elevatorLabel: string;
  floorLabel: string;
  occupancyLabel: string;
  demolitionLabel: string;
  modeLabel: string;
  processCount: number;
  corrections: string[];
  result: EstimateResultData;
  lock?: EstimateResultLock;
  onEdit?: () => void;
}

const SummaryPanel = ({
  regionLabel,
  spaceLabel,
  areaLabel,
  roomLabel,
  buildingAgeLabel,
  materialGradeLabel,
  inputDetails,
  elevatorLabel,
  floorLabel,
  occupancyLabel,
  demolitionLabel,
  modeLabel,
  processCount,
  corrections,
  result,
  lock,
  onEdit,
}: SummaryPanelProps) => {
  const rows = [
    { label: '시공 범위', value: `${modeLabel} (${processCount}개 공정)` },
    { label: '지역 / 공간', value: `${regionLabel} · ${spaceLabel}` },
    { label: '면적 / 방', value: `${areaLabel} / ${roomLabel}` },
    { label: '연식 / 등급', value: `${buildingAgeLabel} / ${materialGradeLabel}` },
    { label: '철거 / 거주', value: `${demolitionLabel} / ${occupancyLabel}` },
    { label: '층수 / EV', value: `${floorLabel} / ${elevatorLabel}` },
  ];

  return (
    <div className={styles.leftPanel}>
      <div className={styles.summarySection}>
        <div className={styles.summaryHeader}>
          <span className={styles.summaryTitle}>입력 정보 요약</span>
          {onEdit && (
            <button type="button" className={styles.editButton} onClick={onEdit}>
              수정
            </button>
          )}
        </div>

        <div className={styles.summaryRows}>
          {rows.map(({ label, value }) => (
            <div key={label} className={styles.summaryRow}>
              <span className={styles.summaryRowLabel}>{label}</span>
              <span className={styles.summaryRowValue}>{value}</span>
            </div>
          ))}
        </div>

        {inputDetails.length > 0 && (
          <div className={styles.summaryRows}>
            <span className={styles.processTotalTitle}>선택한 시공 조건</span>
            {inputDetails.map(({ label, value }) => (
              <div key={label} className={styles.detailCondition}>
                <strong>{label}</strong>
                <span>{value}</span>
              </div>
            ))}
          </div>
        )}
        {corrections.length > 0 && (
          <div className={styles.correctionBox}>
            <span className={styles.correctionTitle}>금액에 반영한 공사 조건</span>
            <p className={styles.correctionItem}>
              비슷한 견적 사례에 우리 집의 면적·자재·현장 조건을 반영해 예상 비용을 조정했어요.
            </p>
            <div className={styles.correctionItems}>
              {corrections.map((c) => (
                <span key={c} className={styles.correctionItem}>
                  {c.replaceAll('지방', '비수도권')}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProcessTotalTable result={result} lock={lock} />
    </div>
  );
};

// ─────────── 메인 컴포넌트 ───────────

export interface EstimateResultViewProps {
  input: EstimateGenerateRequest;
  result: EstimateResultData;
  /** 넘기면 공개된 공정 외의 금액·세부 항목을 잠근다. */
  lock?: EstimateResultLock;
  onEdit?: () => void;
  actions?: ReactNode;
}

export const EstimateResultView = ({ input, result: rawResult, lock, onEdit, actions }: EstimateResultViewProps) => {
  const result = verifiedEstimateResult(input, rawResult);
  const regionLabel = input.지역 === '지방' ? '비수도권' : input.지역 || '-';
  const spaceLabel = input.공간유형 || '-';
  const areaLabel = input.평수 ? `${input.평수}평` : '-';
  const roomLabel = input.방개수 ? `${input.방개수}개` : '-';
  const buildingAgeLabel = input.건물연식 || '-';
  const elevatorLabel = input.엘리베이터 || '-';
  const floorLabel = input.층수 ? `${input.층수}층` : '-';
  const occupancyLabel = input.거주중공사 || '-';
  const modeLabel = input.시공범위 === '전체' ? '전체 리모델링' : '부분 시공';
  const processCount = input.공종.length;
  const demolitionLabel = input.철거여부;

  const inputDetails = [
    ...(input.도배
      ? [
          {
            label: '도배',
            value: `${input.도배.도배지종류} · ${input.도배.범위.join(', ')} · 초배 ${input.도배.초배포함}`,
          },
        ]
      : []),
    ...(input.마루
      ? [{ label: '바닥', value: `${input.마루.자재종류} · ${input.마루.범위} · 철거 ${input.마루.철거여부}` }]
      : []),
    ...(input.욕실
      ? [
          {
            label: '욕실',
            value: `${input.욕실.개수}개 · ${input.욕실.크기} · ${input.욕실.시공범위 ?? '전면 리모델링'} · ${input.욕실.타일상세 ? '타일 상세 지정' : `타일 ${input.욕실.타일등급}`} · 방수 ${input.욕실.방수포함}`,
          },
        ]
      : []),
    ...(input.주방 ? [{ label: '주방', value: `싱크대 ${input.주방.싱크대형태}` }] : []),
  ];

  if (input.도배?.상세범위) {
    inputDetails.push(
      ...input.도배.상세범위.map((row) => ({ label: `도배 · ${row.공간}`, value: `${row.시공면} · ${row.면적_m2}㎡` }))
    );
  }
  if (input.욕실?.타일상세) {
    const tile = input.욕실.타일상세;
    inputDetails.push({
      label: '타일 상세',
      value: `${tile.재질} · ${tile.규격}mm · ${tile.원산지} · ${tile.면적_m2}㎡`,
    });
  }

  const insufficientNames = result.데이터_부족_공종 ?? [];
  const selectionOnlyNames = input.공종.filter(
    (name) => SELECTION_ONLY_KO.has(name) && !insufficientNames.includes(name)
  );

  const accordionItems: ProcessEstimateDisplay[] = result.선택_공종.map((processName) => {
    const rangeData = result.공종별_단가_범위[processName];
    const lineItems = result.공종별_항목_명세[processName] ?? [];
    return {
      processName,
      totalRange: result.현장_견적_필요?.[processName]
        ? '현장 견적 필요'
        : rangeData
          ? formatRange(rangeData.최소, rangeData.최대)
          : '-',
      siteReason: result.현장_견적_필요?.[processName],
      items: groupEstimateItems(lineItems),
      insufficientData: insufficientNames.includes(processName),
    };
  });

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <SummaryPanel
          regionLabel={regionLabel}
          spaceLabel={spaceLabel}
          areaLabel={areaLabel}
          roomLabel={roomLabel}
          buildingAgeLabel={buildingAgeLabel}
          materialGradeLabel={input.자재등급 || '-'}
          inputDetails={inputDetails}
          elevatorLabel={elevatorLabel}
          floorLabel={floorLabel}
          occupancyLabel={occupancyLabel}
          demolitionLabel={demolitionLabel}
          modeLabel={modeLabel}
          processCount={processCount}
          corrections={result.보정_적용}
          result={result}
          lock={lock}
          onEdit={onEdit}
        />

        <div className={styles.rightPanel}>
          <TotalBanner result={result} lock={lock} />

          {selectionOnlyNames.length > 0 && (
            <div className={styles.selectionOnlyNotice}>
              <span className={styles.selectionOnlyText}>
                ℹ 공종 선택만 반영된 항목: {selectionOnlyNames.join(', ')} — 세부 단가는 현장 방문 후 확인하세요.
              </span>
            </div>
          )}

          {insufficientNames.length > 0 && (
            <div className={styles.selectionOnlyNotice}>
              <span className={styles.selectionOnlyText}>
                ℹ 참고 사례가 부족해 금액을 산출하지 못한 항목: {insufficientNames.join(', ')} — 현장 견적으로
                확인하세요.
              </span>
            </div>
          )}

          <div className={styles.detailSection}>
            <span className={styles.detailTitle}>공정별 세부 견적</span>
            <p className={styles.infoText}>
              각 항목의 예상 비용과 참고한 견적 건수예요. 같은 항목에 금액이 여러 개면 각각의 내역을 함께 표시해요.
            </p>
            <div className={styles.accordionList}>
              {accordionItems.map((estimate) => {
                const locked = lock?.lockedProcesses.find((p) => p.name === estimate.processName);
                return locked && lock && !estimate.siteReason ? (
                  <LockedAccordionItem key={estimate.processName} process={locked} loginHref={lock.loginHref} />
                ) : (
                  <AccordionItem key={estimate.processName} estimate={estimate} />
                );
              })}
            </div>
          </div>

          {actions}
        </div>
      </div>
    </div>
  );
};
