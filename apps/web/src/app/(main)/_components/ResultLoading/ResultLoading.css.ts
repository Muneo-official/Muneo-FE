import { media, motion, riseIn } from '@muneo/design-system';
import { keyframes, style } from '@vanilla-extract/css';
const spin = keyframes({ to: { transform: 'rotate(360deg)' } });
export const page = style({
  minHeight: 'calc(100dvh - 64px)',
  background: '#f8f9fc',
  padding: '48px 40px 80px',
  '@media': { [media.mobile]: { padding: '32px 16px 80px' } },
});
export const embedded = style({
  minHeight: 0,
  padding: 0,
  background: 'transparent',
  '@media': { [media.mobile]: { padding: 0 } },
});
export const content = style({
  maxWidth: '1120px',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '28px',
  animation: `${riseIn} ${motion.panel} ${motion.ease} both`,
});
export const heading = style({
  display: 'grid',
  gridTemplateColumns: '24px minmax(0, 1fr)',
  alignItems: 'center',
  columnGap: '12px',
  rowGap: '8px',
});
export const indicator = style({
  width: '22px',
  height: '22px',
  borderRadius: '50%',
  border: '2px solid #e2d9f6',
  borderTopColor: '#8864ca',
  animation: `${spin} 1s linear infinite`,
});
export const title = style({
  fontSize: '26px',
  lineHeight: 1.5,
  color: '#262238',
  fontWeight: 700,
  '@media': { [media.mobile]: { fontSize: '23px' } },
});
export const description = style({
  gridColumn: '2',
  fontSize: '16px',
  lineHeight: 1.7,
  color: '#747080',
  wordBreak: 'keep-all',
});
export const summary = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '16px',
  '@media': { [media.mobile]: { gap: '8px' } },
});
export const card = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '20px',
  minHeight: '140px',
  padding: '24px',
  borderRadius: '16px',
  background: '#fff',
  border: '1px solid #eeeaf5',
  '@media': { [media.mobile]: { padding: '20px 12px' } },
});
export const details = style({ display: 'flex', flexDirection: 'column', gap: '16px' });
export const detail = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
  padding: '28px 24px',
  borderRadius: '16px',
  background: '#fff',
  border: '1px solid #eeeaf5',
});
