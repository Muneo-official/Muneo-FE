import { describe, expect, it } from 'vitest';
import { type EstimateLineItem } from '@/api/estimate';
import { formatEstimateRange, groupEstimateItems } from './resultDisplay';

describe('가견적 금액과 중복 항목 표시', () => {
  it('표시 금액이 같으면 범위를 반복하지 않는다', () => {
    expect(formatEstimateRange(30000, 30000)).toBe('3만원');
    expect(formatEstimateRange(30001, 30010)).toBe('3만원');
    expect(formatEstimateRange(30000, 40000)).toBe('3만원 ~ 4만원');
  });

  it('동일한 인건비는 한 번 표시하고, 서로 다른 금액의 내역은 보존한다', () => {
    const item: EstimateLineItem = {
      description: '인건비',
      amount_range: { 최소: 30000, 중간: 40000, 최대: 50000 },
      등장_사례_수: 3,
    };
    const other = { ...item, amount_range: { 최소: 60000, 중간: 70000, 최대: 80000 } };
    const grouped = groupEstimateItems([item, { ...item, description: ' 인 건비 ' }, other]);
    expect(grouped).toEqual([{ name: '인건비', entries: [item, other] }]);
    expect(item.amount_range.최소).toBe(30000);
  });

  it('이름이 같아도 참고 사례 수가 다른 내역을 제거하지 않는다', () => {
    const item: EstimateLineItem = {
      description: '운송비',
      amount_range: { 최소: 30000, 중간: 30000, 최대: 30000 },
      등장_사례_수: 3,
    };
    expect(groupEstimateItems([item, { ...item, 등장_사례_수: 5 }])[0].entries).toHaveLength(2);
  });
});
