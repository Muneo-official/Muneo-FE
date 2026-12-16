'use client';

import { useSearchParams } from 'next/navigation';
import { useViewTransitionRouter } from '@/hooks/useViewTransitionRouter';
import {
  applyFilters,
  formatDateParam,
  isAnalysisTypeFilter,
  parseDateParam,
  type AppliedFilters,
} from '../../_lib/historyFilter';
import { type HistoryRow } from '../../_types/history.types';
import { HistoryFilterBar } from '../HistoryFilterBar/HistoryFilterBar';
import { HistoryTable } from '../HistoryTable/HistoryTable';

interface HistoryContentProps {
  rows: HistoryRow[];
}

export const HistoryContent = ({ rows }: HistoryContentProps) => {
  const router = useViewTransitionRouter();
  const searchParams = useSearchParams();

  const typeParam = searchParams.get('type');
  const appliedFilters: AppliedFilters = {
    analysisType: isAnalysisTypeFilter(typeParam) ? typeParam : 'all',
    startDate: parseDateParam(searchParams.get('from')),
    endDate: parseDateParam(searchParams.get('to')),
  };

  const filteredRows = applyFilters(rows, appliedFilters);

  return (
    <>
      <HistoryFilterBar
        initialAnalysisType={appliedFilters.analysisType}
        initialStartDate={appliedFilters.startDate}
        initialEndDate={appliedFilters.endDate}
        onSearch={(analysisType, startDate, endDate) => {
          const params = new URLSearchParams();
          if (analysisType !== 'all') {
            params.set('type', analysisType);
          }
          const from = formatDateParam(startDate);
          const to = formatDateParam(endDate);
          if (from) {
            params.set('from', from);
          }
          if (to) {
            params.set('to', to);
          }
          const query = params.toString();
          router.push(query ? `/history?${query}` : '/history');
        }}
      />
      <HistoryTable rows={filteredRows} onRowClick={(id) => router.push(`/history/${id}`)} />
    </>
  );
};
