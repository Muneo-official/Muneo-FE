/** 상호작용은 짧게, 화면·패널 진입은 조금 더 여유 있게 맞춘 공통 모션 기준. */
export const motion = {
  fast: '140ms',
  normal: '220ms',
  panel: '320ms',
  enter: '420ms',
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  exit: 'cubic-bezier(0.4, 0, 1, 1)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;
