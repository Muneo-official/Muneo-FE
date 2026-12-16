import { motion } from '@muneo/design-system';
import { keyframes, style } from '@vanilla-extract/css';
const pulse = keyframes({ '0%, 100%': { opacity: 0.55 }, '50%': { opacity: 1 } });
export const srOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
});
export const bone = style({
  maxWidth: '100%',
  borderRadius: '6px',
  background: '#e9e7f0',
  animation: `${pulse} 1.8s ease-in-out infinite`,
  '@media': { [motion.reduce]: { animation: 'none' } },
});
export const title = style([bone, { width: '300px', height: '42px' }]);
export const subtitle = style([bone, { width: '270px', height: '26px' }]);
export const eyebrow = style([bone, { width: '125px', height: '18px', background: '#e5ddf7' }]);
export const cardTitle = style([bone, { width: '210px', height: '28px' }]);
export const line = style([bone, { width: '90%', height: '17px' }]);
export const shortLine = style([bone, { width: '62%', height: '17px' }]);
export const table = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  background: '#fff',
  borderRadius: '20px',
  padding: '28px 24px',
  minHeight: '330px',
});
export const row = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr 1fr',
  gap: '24px',
  padding: '14px 0',
  borderTop: '1px solid #f1f0f5',
});
export const cell = style([bone, { width: '80%', height: '18px' }]);
