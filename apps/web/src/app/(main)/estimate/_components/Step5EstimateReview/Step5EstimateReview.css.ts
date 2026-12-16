import { media, vars } from '@muneo/design-system';
import { globalStyle, style } from '@vanilla-extract/css';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '100%',
});

export const selectionOnlyNotice = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '8px',
  padding: '10px 14px',
  borderRadius: '8px',
  backgroundColor: vars.color.neutral.n100,
  marginBottom: '12px',
});

export const selectionOnlyText = style({
  fontSize: '14px',
  color: vars.color.neutral.n500,
  lineHeight: vars.typography.lineHeight.lg,
});

export const card = style({
  '@media': {
    [media.compact]: { flexDirection: 'column', gap: '28px' },
    [media.mobile]: { padding: '20px 16px' },
  },
  backgroundColor: vars.color.white,
  borderRadius: '12px',
  padding: '20px 40px 28px',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  width: '100%',
  gap: '40px',
});

/* ── 좌측 패널 ── */

export const leftPanel = style({
  '@media': {
    [media.compact]: { width: '100%' },
    [media.mobile]: { padding: '16px 12px' },
  },
  backgroundColor: '#FAFDFF',
  border: `1px solid #FAFDFF`,
  borderRadius: '12px',
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  flexShrink: 0,
  width: '340px',
});

export const summarySection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
});

export const summaryHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
});

export const summaryTitle = style({
  fontSize: '18px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n900,
  letterSpacing: '-0.02em',
  lineHeight: 1.6,
});

export const editButton = style({
  '@media': {
    [media.mobile]: { minHeight: '40px', padding: '0 14px', fontSize: '15px' },
  },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4px 14px',
  border: `1px solid ${vars.color.neutral.n200}`,
  borderRadius: '8px',
  backgroundColor: vars.color.white,
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n500,
  letterSpacing: '-0.02em',
  cursor: 'pointer',
  whiteSpace: 'normal',
});

export const summaryRows = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  width: '100%',
});

export const summaryRow = style({
  '@media': {
    [media.mobile]: { whiteSpace: 'normal', gap: '12px', lineHeight: 1.5 },
  },
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  borderBottom: `1px solid ${vars.color.neutral.n100}`,
  padding: '0 4px',
  minHeight: '20px',
  fontSize: '14px',
  fontFamily: vars.typography.fontFamily,
  fontWeight: vars.typography.fontWeight.regular,
  lineHeight: 1.6,
  whiteSpace: 'normal',
});

export const summaryRowLabel = style({
  color: vars.color.neutral.n400,
});

export const summaryRowValue = style({
  color: vars.color.neutral.n900,
  textAlign: 'right',
});

export const correctionBox = style({
  backgroundColor: vars.color.brand.primaryBg,
  borderRadius: '12px',
  padding: '8px 15px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  overflow: 'hidden',
  width: '100%',
});

export const correctionTitle = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.brand.primary,
  lineHeight: 1.6,
});

export const correctionItems = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
});

export const correctionItem = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n500,
  lineHeight: 1.6,
});

export const processTotal = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '100%',
});

export const processTotalTitle = style({
  fontSize: '16px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n900,
  lineHeight: 1.6,
});

export const processTotalTable = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
});

export const tableHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: vars.color.neutral.n100,
  borderRadius: '6px',
  padding: '5px 12px',
  marginBottom: '5px',
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n500,
  lineHeight: 1.6,
});

export const tableHeaderCell = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n500,
});

export const tableRows = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
});

export const tableRow = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
});

export const tableRowContent = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 12px',
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n900,
  lineHeight: 1.6,
  whiteSpace: 'normal',
});

export const tableDivider = style({
  height: '1px',
  backgroundColor: vars.color.neutral.n200,
  width: '100%',
});

export const totalRow = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '9px',
  alignItems: 'center',
  width: '100%',
});

export const totalDivider = style({
  height: '2px',
  backgroundColor: vars.color.neutral.n300,
  width: '100%',
});

export const totalContent = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  lineHeight: 1.6,
  whiteSpace: 'normal',
});

export const totalLabel = style({
  color: vars.color.neutral.n900,
});

export const totalValue = style({
  color: vars.color.brand.primary,
  textAlign: 'center',
});

/* ── 우측 패널 ── */

export const rightPanel = style({
  '@media': {
    [media.compact]: { width: '100%' },
  },
  display: 'flex',
  flexDirection: 'column',
  gap: '28px',
  flex: 1,
  minWidth: 0,
});

export const totalBanner = style({
  '@media': {
    [media.mobile]: {
      height: 'auto',
      minHeight: '90px',
      padding: '20px 16px',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '12px',
    },
  },
  background: `linear-gradient(to right, ${vars.color.semantic.success}, #34D399)`,
  borderRadius: '10px',
  padding: '15px 27px',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  minHeight: '112px',
  flexShrink: 0,
});

export const bannerLeft = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '3px',
});

export const bannerSubtitle = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.white,
  lineHeight: 1.6,
});

export const bannerAmount = style({
  '@media': {
    [media.mobile]: { fontSize: '24px' },
  },
  fontSize: vars.typography.fontSize['2xl'],
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.white,
  lineHeight: 1.6,
});

export const bannerRef = style({
  '@media': {
    [media.mobile]: { whiteSpace: 'normal' },
  },
  fontSize: '16px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.white,
  whiteSpace: 'normal',
});

export const detailSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '25px',
});

export const detailTitle = style({
  fontSize: '18px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n900,
  letterSpacing: '-0.02em',
  lineHeight: 1.6,
});

/* ── 아코디언 ── */

export const accordionList = style({
  display: 'flex',
  flexDirection: 'column',
});

export const accordionItemWrapper = style({
  borderBottom: `1px solid ${vars.color.neutral.n200}`,
  selectors: {
    '&:first-child': {
      borderTop: `1px solid ${vars.color.neutral.n200}`,
    },
  },
});

export const accordionHeader = style({
  '@media': {
    [media.mobile]: { gap: '12px', flexWrap: 'wrap' },
  },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  padding: '14px 0',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  ':hover': {
    opacity: 0.75,
  },
});

export const accordionHeaderLeft = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
});

export const accordionArrow = style({
  width: '24px',
  height: '24px',
  flexShrink: 0,
  color: vars.color.neutral.n500,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'transform 0.25s ease',
});

export const accordionArrowOpen = style({
  transform: 'rotate(180deg)',
  color: vars.color.brand.secondary,
});

export const accordionTitle = style({
  fontSize: '16px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n900,
  letterSpacing: '-0.02em',
  lineHeight: 1.6,
  whiteSpace: 'normal',
});

export const accordionAmount = style({
  fontSize: '16px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n900,
  letterSpacing: '-0.02em',
  lineHeight: 1.6,
  whiteSpace: 'normal',
});

export const accordionBody = style({
  paddingBottom: 0,
  selectors: { '&[data-open="true"]': { paddingBottom: '16px' } },
});

export const accordionContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  padding: '0 4px',
});

const accordionTableHeaderBase = {
  alignItems: 'center',
  fontSize: '14px',
  fontFamily: vars.typography.fontFamily,
  fontWeight: vars.typography.fontWeight.regular,
  color: vars.color.neutral.n500,
  lineHeight: 1.6,
} as const;

export const accordionTableHeader = style({
  '@media': {
    [media.mobile]: { gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr) 78px', gap: '8px' },
  },
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(120px, 1fr) 100px',
  gap: '12px',
  ...accordionTableHeaderBase,
});

export const accordionTableHeaderNoRef = style({
  '@media': {
    [media.mobile]: { gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)', gap: '8px' },
  },
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(120px, 1fr)',
  gap: '12px',
  ...accordionTableHeaderBase,
});

globalStyle(`${accordionTableHeader} > *:last-child`, {
  textAlign: 'right',
});

export const accordionDivider = style({
  height: '1px',
  backgroundColor: vars.color.neutral.n200,
  width: '100%',
});

export const accordionRow = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
});

const accordionRowContentBase = {
  alignItems: 'center',
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.bold,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n900,
  lineHeight: 1.6,
} as const;

export const accordionRowContent = style({
  '@media': {
    [media.mobile]: {
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr) 78px',
      gap: '8px',
      overflowWrap: 'anywhere',
      lineHeight: 1.5,
    },
  },
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(120px, 1fr) 100px',
  gap: '12px',
  ...accordionRowContentBase,
});

export const accordionRowContentNoRef = style({
  '@media': {
    [media.mobile]: {
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)',
      gap: '8px',
      overflowWrap: 'anywhere',
      lineHeight: 1.5,
    },
  },
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(120px, 1fr)',
  gap: '12px',
  ...accordionRowContentBase,
});

export const refCountGreen = style({
  color: '#087a50',
  textAlign: 'right',
});

export const refCountOrange = style({
  color: vars.color.semantic.warning,
  textAlign: 'right',
});

export const accordionItemDivider = style({
  height: '1px',
  backgroundColor: vars.color.neutral.n200,
  width: '100%',
});

export const footnotes = style({
  '@media': {
    [media.mobile]: { width: '100%' },
  },
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  width: '252px',
});

export const footnoteGray = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n400,
  lineHeight: 1.6,
});

export const footnoteOrange = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.semantic.warning,
  lineHeight: 1.6,
});

export const emptyNote = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n400,
  lineHeight: 1.6,
  padding: '0 4px 8px',
  margin: 0,
});

/* ── 면책 & 액션 ── */

export const disclaimerSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  alignItems: 'flex-end',
});

export const disclaimerBox = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',
});

export const warningBox = style({
  backgroundColor: vars.color.semantic.warningBg,
  border: `1px solid #FDBA74`,
  borderRadius: vars.radius.sm,
  padding: '11px 16px',
  overflow: 'hidden',
  width: '100%',
});

export const warningText = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.semantic.warning,
  lineHeight: 1.6,
  display: 'flex',
  flexDirection: 'column',
  gap: '3px',
});

export const infoText = style({
  fontSize: '14px',
  fontWeight: vars.typography.fontWeight.regular,
  fontFamily: vars.typography.fontFamily,
  color: vars.color.neutral.n400,
  lineHeight: 1.6,
});

export const actionRow = style({
  '@media': {
    [media.mobile]: { flexWrap: 'wrap', gap: '12px' },
  },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: '16px',
});

/* 하위 호환 — 이전 클래스명 (삭제 예정) */
export const accordionItem = accordionRow;
export const accordionItemRow = accordionRowContent;

export const itemValues = style({ display: 'flex', flexDirection: 'column', gap: '8px' });

export const detailCondition = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  fontSize: '14px',
  lineHeight: 1.7,
  color: vars.color.neutral.n700,
  overflowWrap: 'anywhere',
});

export const bannerPending = style({ fontSize: 22, fontWeight: 700, lineHeight: 1.5 });
