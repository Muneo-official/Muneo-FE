import { recipe } from '@vanilla-extract/recipes';
import { motion } from '../../styles/motion';
import { media } from '../../styles/responsive';
import { vars } from '../../styles/tokens.css';
import { typographyStyles } from '../../styles/typography';

export const selectButtonRecipe = recipe({
  base: {
    '@media': {
      [media.mobile]: { minHeight: '44px' },
      '(hover: hover)': {
        selectors: { '&:hover:not(:disabled):not([aria-disabled="true"])': { transform: 'translateY(-1px)' } },
      },
    },
    ...typographyStyles.label,
    fontWeight: vars.typography.fontWeight.bold,
    fontFamily: vars.typography.fontFamily,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '54px',
    paddingTop: vars.space.md,
    paddingBottom: vars.space.md,
    paddingLeft: vars.space.lg,
    paddingRight: vars.space.lg,
    borderRadius: vars.radius.md,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    transition: `transform ${motion.normal} ${motion.ease}, background-color ${motion.normal} ease, color ${motion.normal} ease, border-color ${motion.normal} ease, box-shadow ${motion.normal} ease, filter ${motion.normal} ease`,
    selectors: {
      '&:active:not(:disabled):not([aria-disabled="true"])': {
        transform: 'translateY(0) scale(0.98)',
        transitionDuration: motion.fast,
      },
      '&:focus-visible': { outline: `3px solid ${vars.color.brand.secondary}`, outlineOffset: '3px' },
      '&:disabled': {
        opacity: 0.5,
        cursor: 'not-allowed',
      },
    },
  },
  variants: {
    selected: {
      true: {
        backgroundColor: '#8F49E9',
        color: vars.color.white,
        border: '1.5px solid transparent',
      },
      false: {
        backgroundColor: vars.color.white,
        color: vars.color.neutral.n700,
        border: `1.5px solid ${vars.color.neutral.n200}`,
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
});
