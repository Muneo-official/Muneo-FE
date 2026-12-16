import { media } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';

export const wrapper = style({
  '@media': {
    [media.mobile]: { minHeight: '100dvh', padding: '16px', alignItems: 'safe center' },
  },
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'radial-gradient(ellipse at 50% 30%, #eee9ff, #f8f9fc 65%)',
});
