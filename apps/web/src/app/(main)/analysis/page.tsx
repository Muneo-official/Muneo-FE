'use client';

import { enterMotion } from '@muneo/design-system';
import { AnalysisLoadingScreen } from './_components/AnalysisLoadingScreen/AnalysisLoadingScreen';
import { DiagnosisReport } from './_components/DiagnosisReport/DiagnosisReport';
import { InputForm } from './_components/InputForm/InputForm';
import { UploadPanel } from './_components/UploadPanel/UploadPanel';
import { useAnalysisStore } from './_store/analysisStore';
import * as styles from './page.css';

const InputView = () => {
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>견적서 진단</h1>
        <p className={styles.pageSubtitle}>업체 견적서의 누락·중복·불분명 항목을 AI가 분석합니다.</p>
      </div>
      <div className={styles.inputLayout}>
        <InputForm />
        <UploadPanel />
      </div>
    </>
  );
};

const AnalysisPage = () => {
  const view = useAnalysisStore((s) => s.view);
  const loading = useAnalysisStore((s) => s.loading);
  const error = useAnalysisStore((s) => s.error);
  const form = useAnalysisStore((s) => s.form);
  const files = useAnalysisStore((s) => s.files);
  const cancelAnalysis = useAnalysisStore((s) => s.cancelAnalysis);

  if (loading) {
    return (
      <div className={styles.page}>
        <AnalysisLoadingScreen companyName={form.companyName} fileCount={files.length} onCancel={cancelAnalysis} />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        {error && (
          <p role="alert" className={styles.errorText}>
            {error} 입력한 내용을 확인하고 다시 진단해 주세요.
          </p>
        )}
        <div key={view} className={enterMotion}>
          {view === 'input' ? <InputView /> : <DiagnosisReport />}
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage;
