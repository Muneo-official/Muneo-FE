import { media, vars } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';
export const sidebar = style({
  position: 'fixed',
  inset: '0 auto 0 0',
  width: vars.layout.sidebarWidth,
  height: '100dvh',
  padding: '40px 16px 16px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '40px',
  background: vars.color.white,
  borderRight: '1px solid #eeedf3',
  '@media': {
    [media.tablet]: {
      width: '100%',
      height: '64px',
      padding: '16px',
      flexDirection: 'row',
      borderBottom: '1px solid #eeedf3',
    },
  },
});
export const nav = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  gap: '12px',
  '@media': { [media.tablet]: { display: 'none' } },
});
export const item = style({
  height: '52px',
  borderRadius: '12px',
  background: '#f6f4fa',
  selectors: { '&:first-child': { background: '#eeebff' } },
});
export const account = style({
  width: '100%',
  height: '72px',
  borderRadius: '16px',
  background: '#f6f7fa',
  marginTop: 'auto',
  '@media': { [media.tablet]: { display: 'none' } },
});
