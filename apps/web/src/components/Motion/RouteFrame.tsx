import { enterMotion } from '@muneo/design-system';
import { type ReactNode } from 'react';

/** 고정 헤더·사이드바 바깥이 아닌 페이지 본문에만 진입 모션을 적용한다. */
export const RouteFrame = ({ children }: { children: ReactNode }) => (
  <div className={enterMotion} data-route-frame>
    {children}
  </div>
);
