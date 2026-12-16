import { keyframes, style } from '@vanilla-extract/css';
import { motion } from './motion';

export const fadeIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
export const riseIn = keyframes({
  from: { opacity: 0, transform: 'translateY(10px)' },
  to: { opacity: 1, transform: 'none' },
});
export const panelIn = keyframes({
  from: { opacity: 0, transform: 'translateY(10px) scale(0.98)' },
  to: { opacity: 1, transform: 'none' },
});
export const enterMotion = style({
  minWidth: 0,
  width: '100%',
  animation: `${riseIn} ${motion.panel} ${motion.ease} both`,
  '@media': { [motion.reduce]: { animation: 'none' } },
});
