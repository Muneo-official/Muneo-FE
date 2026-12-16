import { motion } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';

export const region = style({
  display: 'grid',
  gridTemplateRows: '0fr',
  opacity: 0,
  visibility: 'hidden',
  transition: `grid-template-rows ${motion.panel} ${motion.ease}, opacity ${motion.normal} ease, visibility 0s linear ${motion.panel}`,
  selectors: {
    '&[data-open="true"]': { gridTemplateRows: '1fr', opacity: 1, visibility: 'visible', transitionDelay: '0s' },
  },
  '@media': { [motion.reduce]: { transition: 'none' } },
});
export const inner = style({ minHeight: 0, overflow: 'hidden' });
