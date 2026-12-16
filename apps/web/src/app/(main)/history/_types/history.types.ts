export type RiskStatus = { missing: number; unclear: number; duplicate?: number };
export type AnalysisStatus = '완료' | '진행중' | '대기';

export interface HistoryRow {
  id: string;
  date: string;
  analysisType: string;
  constructionType: string;
  vendor?: string | null;
  risk: RiskStatus;
  status: AnalysisStatus;
}

export interface EstimateSummary {
  constructionType: string;
  selectedProcesses: string[];
  totalEstimate: string;
  analyzedAt: string;
}
