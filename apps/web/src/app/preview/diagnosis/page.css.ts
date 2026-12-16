import { motion, vars } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';

export const page = style({
  maxWidth: '960px',
  margin: '0 auto',
  padding: '48px 20px 80px',
  display: 'flex',
  flexDirection: 'column',
  gap: '28px',
  color: vars.color.neutral.n900,
});
export const header = style({ display: 'flex', flexDirection: 'column', gap: '16px', lineHeight: 1.8 });
export const backLink = style({
  alignSelf: 'flex-start',
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  padding: '8px 16px',
  borderRadius: '10px',
  border: '1px solid #ded4f4',
  backgroundColor: '#f5f1fc',
  color: '#624096',
  fontSize: '16px',
  fontWeight: 600,
  textDecoration: 'none',
  transition: `background-color ${motion.normal} ease, border-color ${motion.normal} ease`,
  ':hover': { backgroundColor: '#ece4f9', borderColor: '#b9a0df' },
  ':focus-visible': { outline: `2px solid ${vars.color.brand.secondary}`, outlineOffset: '3px' },
});
export const badge = style({ fontSize: '13px', fontWeight: 600, color: vars.color.brand.primary });
export const title = style({ fontSize: '30px', fontWeight: 700, lineHeight: 1.4, wordBreak: 'keep-all' });
