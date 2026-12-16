import { vars } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';
const badge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.5,
  whiteSpace: 'nowrap',
});
export const risk = style([badge, { background: vars.color.brand.secondaryBg, color: vars.color.brand.secondary }]);
export const estimate = style([badge, { background: vars.color.semantic.infoBg, color: vars.color.semantic.info }]);
