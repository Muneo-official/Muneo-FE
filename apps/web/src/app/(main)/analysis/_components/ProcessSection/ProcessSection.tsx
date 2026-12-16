'use client';

import { CaretDownIcon } from '@muneo/design-system';
import { useState } from 'react';
import { Collapsible } from '@/components/Motion/Collapsible';
import { IssueCounts } from './IssueCounts';
import { type ProcessSectionData } from '../../_types/analysis.types';
import { DiagnosisItem } from '../DiagnosisItem/DiagnosisItem';
import * as styles from './ProcessSection.css';

interface ProcessSectionProps {
  section: ProcessSectionData;
}

export const ProcessSection = ({ section }: ProcessSectionProps) => {
  const [open, setOpen] = useState(false);

  const counts = { 누락: 0, 불분명: 0, 중복: 0 };
  for (const item of section.items) {
    if (item.status !== '정상') {
      counts[item.status] += 1;
    }
  }

  return (
    <div className={styles.section}>
      <button
        id={`process-toggle-${section.id}`}
        type="button"
        className={styles.sectionHeader}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={`process-body-${section.id}`}
      >
        <span className={`${styles.chevron}${open ? '' : ` ${styles.chevronClosed}`}`}>
          <CaretDownIcon width={14} height={14} />
        </span>
        <span className={styles.sectionName}>{section.name}</span>
        <IssueCounts counts={counts} />
      </button>
      <Collapsible id={`process-body-${section.id}`} open={open}>
        <div className={styles.itemList}>
          {section.items.map((item) => (
            <DiagnosisItem key={item.id} item={item} />
          ))}
        </div>
      </Collapsible>
      <div className={styles.divider} />
    </div>
  );
};
