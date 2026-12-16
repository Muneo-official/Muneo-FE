import { style } from '@vanilla-extract/css';
import { motion } from '../../styles/motion';
import { panelIn } from '../../styles/motion.css';
import { media } from '../../styles/responsive';
import { vars } from '../../styles/tokens.css';
import { typographyStyles } from '../../styles/typography';

export const wrapper = style({
  position: 'relative',
  display: 'inline-block',
  width: '100%',
});

export const trigger = style({
  '@media': {
    [media.mobile]: { minHeight: '44px' },
  },
  ...typographyStyles.labelSm,
  fontWeight: vars.typography.fontWeight.regular,
  color: vars.color.neutral.n900,
  fontFamily: vars.typography.fontFamily,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.neutral.n200}`,
  borderRadius: '10px',
  paddingTop: '6px',
  paddingBottom: '6px',
  paddingLeft: vars.space.xl,
  paddingRight: vars.space.md,
  cursor: 'pointer',
  selectors: {
    '&:focus': {
      outline: 'none',
      borderColor: vars.color.brand.primary,
    },
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
});

export const panel = style({
  animation: `${panelIn} ${motion.normal} ${motion.ease} both`,
  transformOrigin: 'top center',
  '@media': {
    [media.mobile]: { width: '100%', maxHeight: 'min(320px, 50dvh)', overflowY: 'auto', padding: '6px 12px' },
  },
  position: 'absolute',
  top: 'calc(100% + 4px)',
  left: 0,
  minWidth: '100%',
  zIndex: 10,
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.neutral.n200}`,
  borderRadius: '10px',
  paddingTop: '6px',
  paddingBottom: '6px',
  paddingLeft: vars.space.xl,
  paddingRight: vars.space.md,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  listStyle: 'none',
  margin: 0,
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
});

export const optionItem = style({
  transition: `color ${motion.fast} ease, background-color ${motion.fast} ease`,
  borderRadius: '6px',
  ':hover': { color: vars.color.brand.secondary, background: vars.color.brand.primaryBg },
  '@media': {
    [media.mobile]: { minHeight: '44px', display: 'flex', alignItems: 'center', whiteSpace: 'normal' },
  },
  ...typographyStyles.labelSm,
  fontWeight: vars.typography.fontWeight.regular,
  color: vars.color.neutral.n900,
  fontFamily: vars.typography.fontFamily,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  selectors: {
    '&[aria-selected="true"]': {
      color: vars.color.brand.primary,
      fontWeight: vars.typography.fontWeight.semiBold,
    },
  },
});

export const caret = style({
  flexShrink: 0,
  color: vars.color.neutral.n500,
  transition: `transform ${motion.normal} ${motion.ease}`,
});

export const caretOpen = style({
  transform: 'rotate(180deg)',
});
