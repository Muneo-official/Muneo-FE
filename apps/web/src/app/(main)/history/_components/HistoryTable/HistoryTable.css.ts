import { media, vars } from '@muneo/design-system';
import { style } from '@vanilla-extract/css';
import * as mobile from '../../../_components/mobileHistory.css';

export const card = style({
  '@media': {
    [media.mobile]: { padding: '20px 16px' },
  },
  backgroundColor: vars.color.white,
  borderRadius: '16px',
  boxShadow: '0px 2px 2px 0px rgba(0, 0, 0, 0.11)',
  padding: '21px 24px 40px',
  width: '100%',
});

export const table = style([
  mobile.mobileHistory,
  {
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
  },
]);

export const colId = style({ width: '6%' });
export const colDate = style({ width: '12%' });
export const colAnalysisType = style({ width: '20%' });
export const colConstructionType = style({ width: '32%' });
export const colRisk = style({ width: '17%' });
export const colStatus = style({ width: '13%' });

export const thead = style({
  borderBottom: `1px solid ${vars.color.neutral.n200}`,
});

export const th = style({
  padding: '12px 16px 12px 0',
  fontFamily: vars.typography.fontFamily,
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.bold,
  color: vars.color.neutral.n400,
  textAlign: 'left',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const tr = style({
  borderBottom: `1px solid ${vars.color.neutral.n200}`,
  cursor: 'pointer',
  transition: 'background-color 0.1s ease',
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
    '&:hover': {
      backgroundColor: vars.color.neutral.nSurface,
    },
  },
});

export const td = style({
  padding: '18px 16px 18px 0',
  fontFamily: vars.typography.fontFamily,
  fontSize: '15px',
  fontWeight: vars.typography.fontWeight.regular,
  color: '#374151',
  verticalAlign: 'middle',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const tdId = style([td, { '@media': { [media.mobile]: { display: 'none' } } }]);
export const tdDate = style([td, mobile.mobileDate]);
export const tdVendor = style([td, mobile.mobileVendor]);
export const tdStatus = style([td, mobile.mobileAction]);
export const tdRisk = style([td, { '@media': { [media.mobile]: { gridColumn: '1 / -1' } } }]);
export const riskList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  '@media': { [media.mobile]: { flexDirection: 'row', flexWrap: 'wrap', gap: '6px 12px' } },
});
export const tdAnalysisType = style([
  td,
  mobile.mobileType,
  {
    fontSize: '14px',
    fontWeight: vars.typography.fontWeight.semiBold,
    letterSpacing: '-0.02em',
  },
]);

export const riskDanger = style({ color: '#ef4444', fontSize: '14px' });
export const riskWarning = style({ color: '#f59e0b', fontSize: '14px' });
export const riskNone = style({ color: '#9ca3af', '@media': { [media.mobile]: { display: 'none' } } });
export const statusComplete = style({ color: '#10b981' });
export const statusInProgress = style({ color: '#f59e0b' });
export const statusPending = style({ color: '#9ca3af' });

export const emptyRow = style({
  '@media': { [media.mobile]: { display: 'block' } },
  textAlign: 'center',
  padding: '48px 0',
  fontFamily: vars.typography.fontFamily,
  fontSize: '15px',
  color: vars.color.neutral.n400,
});

export const tableScroll = style({
  width: '100%',
  overflowX: 'auto',
  overscrollBehaviorX: 'contain',
});

export const vendor = style({
  display: 'block',
  fontSize: '16px',
  fontWeight: 600,
  whiteSpace: 'normal',
  overflowWrap: 'anywhere',
});
export const context = style({
  display: 'block',
  marginTop: '4px',
  color: vars.color.neutral.n500,
  fontSize: '14px',
  whiteSpace: 'normal',
});

export const riskDuplicate = style({ color: vars.color.semantic.info, fontSize: '14px' });
