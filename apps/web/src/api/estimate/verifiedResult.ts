import { type EstimateGenerateRequest, type EstimateResultData } from './types';

/** 구버전 서버가 세부 입력을 무시했을 때 전체 공사 금액을 부분 시공 금액으로 표시하지 않는다. */
export const verifiedEstimateResult = <T extends EstimateResultData>(input: EstimateGenerateRequest, result: T): T => {
  const detailed = [
    ...(input.공종.includes('도배') && input.도배?.상세범위 ? ['도배'] : []),
    ...(input.공종.includes('욕실') && input.욕실?.타일상세 ? ['욕실'] : []),
  ];
  if (!detailed.length || result.상세_산정_버전 === 1) {
    return result;
  }
  const safe = {
    ...result,
    공종별_단가_범위: { ...result.공종별_단가_범위 },
    공종별_항목_명세: { ...result.공종별_항목_명세 },
    현장_견적_필요: { ...result.현장_견적_필요 },
  };
  delete safe.총_견적_범위;
  for (const name of [...detailed, '마감/공과잡비']) {
    delete safe.공종별_단가_범위[name];
    delete safe.공종별_항목_명세[name];
  }
  for (const name of detailed) {
    safe.현장_견적_필요[name] = '입력한 세부 조건으로 계산된 금액을 확인하지 못했어요. 현장 견적이 필요해요.';
  }
  safe.보정_적용 = [];
  return safe;
};
