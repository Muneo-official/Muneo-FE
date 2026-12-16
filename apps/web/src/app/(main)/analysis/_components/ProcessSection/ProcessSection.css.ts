import { vars } from '@muneo/design-system';
import { style, styleVariants } from '@vanilla-extract/css';

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

export const sectionHeader = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  background: 'none',
  border: 'none',
  padding: '16px 0',
  flexWrap: 'wrap',
  minHeight: '64px',
  cursor: 'pointer',
  width: '100%',
  textAlign: 'left',
});

export const chevron = style({
  fontSize: '14px',
  color: vars.color.neutral.n700,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'transform 0.3s ease',
  transformOrigin: 'center',
});

export const chevronClosed = style({
  transform: 'rotate(-90deg)',
});

export const sectionName = style({
  fontFamily: vars.typography.fontFamily,
  fontSize: '18px',
  fontWeight: vars.typography.fontWeight.bold,
  color: vars.color.neutral.n900,
  letterSpacing: '-0.02em',
  lineHeight: 1.6,
  whiteSpace: 'normal',
});

export const itemList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  minHeight: 0,
  overflow: 'hidden',
});

export const divider = style({
  height: '1px',
  backgroundColor: vars.color.neutral.n200,
  marginTop: '4px',
});

export const lockedMeta = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  marginLeft: 'auto',
  color: vars.color.neutral.n500,
  fontFamily: vars.typography.fontFamily,
  fontSize: '15px',
  fontWeight: vars.typography.fontWeight.medium,
  whiteSpace: 'normal',
});

export const lockedItems = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
});

export const issueCounts = style({ display: 'inline-flex', flexWrap: 'wrap', gap: '8px', marginLeft: '8px' });
const badge = { padding: '5px 10px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, lineHeight: 1.5 } as const;
export const issueBadge = styleVariants({
  누락: { ...badge, color: vars.color.semantic.danger, background: vars.color.semantic.dangerBg },
  불분명: { ...badge, color: vars.color.semantic.warning, background: vars.color.semantic.warningBg },
  중복: { ...badge, color: vars.color.semantic.info, background: vars.color.semantic.infoBg },
});
export const noIssues = style({ fontSize: '14px', color: vars.color.neutral.n600 });
