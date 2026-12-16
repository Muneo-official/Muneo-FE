'use client';

import { enterMotion } from '@muneo/design-system';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/app/(main)/_components/UserProvider/UserProvider';
import { DiagnosisReportView } from '@/app/(main)/analysis/_components/DiagnosisReport/DiagnosisReportView';
import { EstimateResultView } from '@/app/(main)/estimate/_components/EstimateResultView/EstimateResultView';
import { readHistoryCache, writeHistoryCache, type CachedHistoryResult } from '@/lib/historyCache';
import { ResultLoading } from '../../_components/ResultLoading/ResultLoading';

export const HistoryCacheWriter = ({ id, data }: { id: string; data: CachedHistoryResult }) => {
  const user = useUser();
  useEffect(() => {
    void writeHistoryCache(user.id, id, data);
  }, [user.id, id, data]);
  return null;
};

const CachedResult = ({ userId, id }: { userId: number; id: string }) => {
  const [cached, setCached] = useState<CachedHistoryResult>();
  useEffect(() => {
    let active = true;
    void readHistoryCache(userId, id).then((result) => {
      if (active) {
        setCached(result);
      }
    });
    return () => {
      active = false;
    };
  }, [userId, id]);
  if (!cached) {
    return <ResultLoading kind="history" embedded />;
  }
  return (
    <div className={enterMotion}>
      <p role="status" style={{ padding: '16px 0', fontSize: '16px' }}>
        최근 저장한 결과예요. 최신 내용을 확인하고 있어요.
      </p>
      {cached?.kind === 'risk' && <DiagnosisReportView result={cached.result} />}
      {cached?.kind === 'estimate' && <EstimateResultView input={cached.input} result={cached.result} />}
    </div>
  );
};

export const CachedHistoryDetail = () => {
  const user = useUser();
  const { id } = useParams<{ id: string }>();
  return <CachedResult key={`${user.id}:${id}`} userId={user.id} id={id} />;
};
