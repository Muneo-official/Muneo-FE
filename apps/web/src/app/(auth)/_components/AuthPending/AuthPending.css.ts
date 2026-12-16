import { motion, panelIn, vars } from '@muneo/design-system';
import { globalStyle, keyframes, style } from '@vanilla-extract/css';

const spin = keyframes({ to: { transform: 'rotate(360deg)' } });
const breathe = keyframes({ '0%, 100%': { opacity: 0.35 }, '50%': { opacity: 1 } });
export const page = style({
  minHeight: '100dvh',
  display: 'grid',
  placeItems: 'center',
  padding: '24px',
  background: 'radial-gradient(ellipse at 50% 30%, #eee9ff, #f8f9fc 65%)',
});
export const card = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '24px',
  padding: '40px 24px',
  width: '100%',
  maxWidth: '440px',
  borderRadius: '24px',
  background: vars.color.white,
  border: '1px solid #ece8f4',
  boxShadow: '0 20px 60px rgba(67,43,112,0.06)',
  textAlign: 'center',
  animation: `${panelIn} ${motion.enter} ${motion.ease} both`,
});
export const embedded = style({ padding: '24px 12px', border: 'none', boxShadow: 'none', background: 'transparent' });
export const emblem = style({
  display: 'grid',
  placeItems: 'center',
  width: '72px',
  height: '72px',
  borderRadius: '24px',
  background: 'linear-gradient(140deg, #eee8ff, #f6f3ff)',
  color: '#7752c6',
  marginTop: '4px',
});
export const spinner = style({
  width: '30px',
  height: '30px',
  borderRadius: '50%',
  border: '3px solid #ded3f7',
  borderTopColor: '#7752c6',
  animation: `${spin} 1s linear infinite`,
  '@media': { [motion.reduce]: { animation: 'none' } },
});
export const copy = style({ display: 'flex', flexDirection: 'column', gap: '8px' });
export const title = style({ fontSize: '25px', lineHeight: 1.5, fontWeight: 700, color: vars.color.neutral.n900 });
export const description = style({
  fontSize: '16px',
  lineHeight: 1.7,
  color: vars.color.neutral.n600,
  wordBreak: 'keep-all',
});
export const preview = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  padding: '16px',
  width: '100%',
  maxWidth: '272px',
  borderRadius: '14px',
  backgroundColor: '#f8f9fc',
  border: '1px solid #f0edf6',
});
export const previewHeading = style({
  width: '42%',
  height: '8px',
  borderRadius: '4px',
  background: '#d8ccec',
  marginBottom: '4px',
});
export const previewCards = style({ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' });
export const previewCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  padding: '12px',
  borderRadius: '8px',
  background: '#fff',
  border: '1px solid #eeeaf5',
  animation: `${breathe} 1.8s ease-in-out infinite`,
});
globalStyle(`${previewCard} span`, { display: 'block', height: '6px', borderRadius: '3px', background: '#e4ddf0' });
globalStyle(`${previewCard} span:last-child`, { width: '60%', background: '#eeebf4' });
export const previewRow = style({ height: '6px', borderRadius: '3px', background: '#e9e5f0' });
export const dots = style({ display: 'flex', gap: '6px', height: '6px' });
globalStyle(`${dots} span`, {
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  background: '#a28aca',
  animation: `${breathe} 1.4s ease-in-out infinite`,
});
globalStyle(`${dots} span:nth-child(2)`, { animationDelay: '160ms' });
globalStyle(`${dots} span:nth-child(3)`, { animationDelay: '320ms' });
