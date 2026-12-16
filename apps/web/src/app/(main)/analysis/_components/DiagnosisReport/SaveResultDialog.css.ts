import { fadeIn, media, motion, panelIn, vars } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';

export const dialog = style({
  animation: `${panelIn} ${motion.panel} ${motion.ease} both`,
  margin: 'auto',
  padding: '40px',
  width: 'min(680px, calc(100vw - 32px))',
  maxHeight: 'calc(100dvh - 48px)',
  border: 'none',
  borderRadius: '24px',
  background: vars.color.white,
  color: vars.color.neutral.n900,
  boxShadow: '0 24px 80px rgba(17, 24, 39, 0.2)',
  overflowY: 'auto',
  '::backdrop': { animation: `${fadeIn} ${motion.normal} ease both`, background: 'rgba(17, 24, 39, 0.48)' },
  '@media': { [media.mobile]: { padding: '32px 20px' } },
});
export const content = style({ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '24px' });
export const close = style({
  position: 'absolute',
  right: '12px',
  top: '12px',
  width: '44px',
  height: '44px',
  fontSize: '28px',
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  color: vars.color.neutral.n600,
});
export const check = style({
  alignSelf: 'center',
  display: 'grid',
  placeItems: 'center',
  width: '64px',
  height: '64px',
  borderRadius: '50%',
  fontSize: '32px',
  color: vars.color.semantic.success,
  background: vars.color.semantic.successBg,
});
export const title = style({
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: 1.5,
  textAlign: 'center',
  wordBreak: 'keep-all',
});
export const description = style({
  fontSize: '17px',
  lineHeight: 1.7,
  textAlign: 'center',
  color: vars.color.neutral.n600,
});
export const actions = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '16px',
  marginTop: '8px',
  '@media': { [media.mobile]: { gridTemplateColumns: '1fr' } },
});
export const action = style({ minHeight: '84px', whiteSpace: 'normal', fontSize: '17px' });
