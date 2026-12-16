import { describe, expect, it } from 'vitest';
import { type EstimateGenerateRequest, type EstimateResultData } from './types';
import { verifiedEstimateResult } from './verifiedResult';

const input = {
  공종: ['도배'],
  도배: { 상세범위: [{ 공간: '거실', 시공면: '벽 한 면', 면적_m2: 8.4 }] },
} as EstimateGenerateRequest;
const result: EstimateResultData = {
  선택_공종: ['도배'],
  총_견적_범위: { 최소: 1000000, 중간: 2000000, 최대: 3000000 },
  공종별_단가_범위: { 도배: { 최소: 1000000, 중간: 2000000, 최대: 3000000 } },
  공종별_항목_명세: {
    도배: [{ description: '실크벽지', amount_range: { 최소: 1000000, 중간: 2000000, 최대: 3000000 }, 등장_사례_수: 3 }],
  },
  보정_적용: ['구버전 보정'],
  참고_사례_수: 3,
};

describe('상세 견적 응답 버전 확인', () => {
  it('세부 입력을 무시한 구버전 응답의 전체 비용은 노출하거나 저장하지 않는다', () => {
    const safe = verifiedEstimateResult(input, result);
    expect(safe.총_견적_범위).toBeUndefined();
    expect(safe.공종별_단가_범위.도배).toBeUndefined();
    expect(safe.공종별_항목_명세.도배).toBeUndefined();
    expect(safe.현장_견적_필요?.도배).toContain('현장 견적');
    expect(result.공종별_단가_범위.도배).toBeDefined();
  });
  it('새 계산 결과와 기존 일반 입력은 그대로 보존한다', () => {
    const verified = { ...result, 상세_산정_버전: 1 };
    expect(verifiedEstimateResult(input, verified)).toBe(verified);
    expect(verifiedEstimateResult({ ...input, 도배: undefined }, result)).toBe(result);
  });
});
