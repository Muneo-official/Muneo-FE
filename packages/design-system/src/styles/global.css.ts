import { globalStyle, style } from '@vanilla-extract/css';
import { media } from './responsive';
import { vars } from './tokens.css';

globalStyle('*, *::before, *::after', {
  margin: 0,
  padding: 0,
  boxSizing: 'border-box',
});

// 루트에서 클래스를 참조해 전역 스타일이 번들 최적화 중 누락되지 않도록 한다.
export const documentStyles = style({
  fontFamily: vars.typography.fontFamily,
  WebkitTextSizeAdjust: '100%',
  lineHeight: vars.typography.lineHeight.lg,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
});

globalStyle('body', {
  color: vars.color.neutral.n900,
  backgroundColor: vars.color.white,
});

globalStyle('button, input, textarea, select', {
  fontFamily: 'inherit',
});

globalStyle('input, textarea, select', {
  '@media': { [media.mobile]: { fontSize: '16px' } },
});

// CSS와 JS 애니메이션이 섞여 있어도 사용자 모션 설정을 우선한다.
globalStyle('*, *::before, *::after', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animationDuration: '0.01ms !important',
      animationDelay: '0ms !important',
      animationIterationCount: '1 !important',
      transitionDuration: '0.01ms !important',
      transitionDelay: '0ms !important',
      scrollBehavior: 'auto',
    },
  },
});
