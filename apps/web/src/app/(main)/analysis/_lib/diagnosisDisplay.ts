import { type DiagnosisItemData } from '../_types/analysis.types';

export const diagnosisTitle = (item: DiagnosisItemData): string => {
  // 상태는 별도 배지에 표시하므로 제목 끝에서 반복되는 상태만 제거한다.
  const title = item.title
    .trim()
    .replace(new RegExp(`\\s+${item.status}$`), '')
    .trim();
  return title || item.title;
};

export const distinctDescription = (item: DiagnosisItemData): string => {
  const normalize = (value: string) =>
    value
      .replace(/[\s.,·]/g, '')
      .replace(new RegExp(`${item.status}$`), '')
      .replace(/필수항목$/, '');
  return normalize(item.description) === normalize(item.title) ? '' : item.description;
};
