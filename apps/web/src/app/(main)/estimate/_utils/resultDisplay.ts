import { type EstimateLineItem } from '@/api/estimate';

const formatWon = (amount: number) => `${Math.round(amount / 10000).toLocaleString('ko-KR')}만원`;

export const formatEstimateRange = (min: number, max: number): string => {
  const low = formatWon(min);
  const high = formatWon(max);
  return low === high ? low : `${low} ~ ${high}`;
};

/** 같은 이름은 한 행에 묶되, 서로 다른 금액과 참고 건수는 그대로 보존한다. */
export const groupEstimateItems = (items: EstimateLineItem[]) => {
  const groups = new Map<string, { name: string; entries: EstimateLineItem[] }>();
  for (const item of items) {
    const name = item.description.trim().replace(/\s+/g, ' ');
    const key = name.replace(/\s/g, '');
    const group = groups.get(key) ?? { name, entries: [] };
    const duplicate = group.entries.some(
      (entry) =>
        entry.amount_range.최소 === item.amount_range.최소 &&
        entry.amount_range.중간 === item.amount_range.중간 &&
        entry.amount_range.최대 === item.amount_range.최대 &&
        entry.등장_사례_수 === item.등장_사례_수
    );
    if (!duplicate) {
      group.entries.push(item);
    }
    groups.set(key, group);
  }
  return [...groups.values()];
};
