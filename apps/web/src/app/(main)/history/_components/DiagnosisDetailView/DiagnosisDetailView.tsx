'use client';

import { DiagnosisFeedback } from '@/app/(main)/analysis/_components/DiagnosisFeedback/DiagnosisFeedback';
import { DiagnosisReportView } from '@/app/(main)/analysis/_components/DiagnosisReport/DiagnosisReportView';
import { type DiagnosisResult } from '@/app/(main)/analysis/_types/analysis.types';

export const DiagnosisDetailView = ({ result, reportId }: { result: DiagnosisResult; reportId?: string }) => (
  <DiagnosisReportView result={result}>
    <DiagnosisFeedback key={reportId} reportId={reportId} />
  </DiagnosisReportView>
);
