import { fadeIn, media, motion, vars } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';

export const page = style({
  '@media': {
    [media.compact]: { padding: '32px 32px 100px' },
    [media.mobile]: { padding: '28px 16px 100px', minHeight: 'calc(100dvh - 64px)' },
  },
  backgroundColor: '#f8f9fc',
  minHeight: '100vh',
  padding: '46px 60px 100px',
});

export const content = style({
  animation: `${fadeIn} ${motion.panel} ${motion.ease} both`,
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  maxWidth: '1280px',
  margin: '0 auto',
});

export const greetingSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
});

export const greetingTitle = style({
  fontSize: '26px',
  fontFamily: vars.typography.fontFamilyDisplay,
  fontWeight: vars.typography.fontWeight.bold,
  color: 'rgba(17, 24, 39, 0.85)',
  lineHeight: 1.6,
  margin: 0,
});

export const greetingName = style({
  color: vars.color.brand.primary,
});

export const greetingSubtitle = style({
  fontSize: '16px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n500,
  letterSpacing: '-0.02em',
  opacity: 0.9,
  margin: 0,
});

export const actions = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '20px',
  margin: '12px 0 24px',
  '@media': { [media.mobile]: { gridTemplateColumns: '1fr' } },
});
export const actionCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '40px 28px',
  minHeight: '220px',
  justifyContent: 'center',
  borderRadius: '20px',
  background: vars.color.white,
  border: `1px solid ${vars.color.neutral.n200}`,
  textDecoration: 'none',
  transition: `transform ${motion.panel} ${motion.ease}, border-color ${motion.normal} ease, box-shadow ${motion.panel} ease`,
  ':active': { transform: 'scale(0.99)' },
  ':focus-visible': { outline: `3px solid ${vars.color.brand.primary}`, outlineOffset: '3px' },
  '@media': {
    [media.mobile]: { padding: '24px 20px' },
    '(hover: hover)': {
      ':hover': {
        borderColor: vars.color.brand.primary,
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 30px rgba(69,62,239,0.08)',
      },
    },
  },
});
export const actionEyebrow = style({ color: vars.color.brand.primary, fontSize: '16px', fontWeight: 600 });
export const actionTitle = style({
  color: vars.color.neutral.n900,
  fontSize: '25px',
  fontWeight: 700,
  lineHeight: 1.5,
});
export const actionDescription = style({
  color: vars.color.neutral.n600,
  fontSize: '17px',
  lineHeight: 1.8,
  wordBreak: 'keep-all',
});
