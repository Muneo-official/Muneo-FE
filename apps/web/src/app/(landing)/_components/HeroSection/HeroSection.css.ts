import { media, motion, vars } from '@muneo/design-system';
import { keyframes, style } from '@vanilla-extract/css';

const fadeUp = keyframes({
  from: { opacity: 0, transform: 'translateY(16px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
});
export const section = style({
  position: 'relative',
  padding: '80px 0 64px',
  background: 'linear-gradient(180deg, rgba(69, 62, 239, 0.11) 0%, rgba(155, 134, 255, 0.02) 100%)',
  '@media': { [media.tablet]: { padding: '56px 0 64px' }, [media.mobile]: { padding: '40px 0 64px' } },
});
export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '48px',
  width: '100%',
  maxWidth: '1280px',
  margin: '0 auto',
  padding: '0 48px',
  '@media': { [media.tablet]: { padding: '0 32px' }, [media.mobile]: { padding: '0 20px', gap: '32px' } },
});
export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.1fr)',
  alignItems: 'center',
  gap: '40px',
  '@media': { [media.tablet]: { gridTemplateColumns: 'minmax(0, 1fr)', gap: '40px' } },
});
export const left = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '24px',
  animation: `${fadeUp} 0.6s ease both`,
  '@media': {
    [media.tablet]: { alignItems: 'center', textAlign: 'center' },
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});
export const eyebrow = style({ fontSize: '16px', fontWeight: 600, color: vars.color.brand.secondary });
export const headline = style({
  display: 'flex',
  flexDirection: 'column',
  fontFamily: vars.typography.fontFamilyDisplay,
  fontSize: 'clamp(32px, 3.2vw, 44px)',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.02em',
  color: vars.color.neutral.n900,
  wordBreak: 'keep-all',
  '@media': { [media.mobile]: { fontSize: 'clamp(26px, 7vw, 38px)', letterSpacing: '-0.02em' } },
});
export const headlineAccent = style({ color: '#7043b8' });
export const description = style({
  fontSize: '18px',
  color: vars.color.neutral.n600,
  lineHeight: 1.8,
  wordBreak: 'keep-all',
  marginBottom: '8px',
});
export const previewCard = style({
  width: '100%',
  maxWidth: '540px',
  justifySelf: 'center',
  margin: 0,
  padding: '28px',
  border: '1px solid #e5def4',
  borderRadius: '20px',
  background: vars.color.white,
  boxShadow: '0 16px 48px rgba(74, 45, 125, 0.08)',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  animation: `${fadeUp} 0.6s ease 0.1s both`,
  '@media': {
    [media.mobile]: { padding: '20px', gap: '16px' },
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});
export const previewHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  fontSize: '16px',
  fontWeight: 600,
  color: vars.color.neutral.n700,
});
export const exampleBadge = style({
  flexShrink: 0,
  padding: '4px 8px',
  borderRadius: '6px',
  fontSize: '14px',
  color: vars.color.neutral.n600,
  background: vars.color.neutral.n100,
});
export const document = style({
  padding: '16px 20px',
  borderRadius: '10px',
  background: '#f8f9fc',
  borderLeft: '3px solid #d9dce7',
});
export const documentLabel = style({ fontSize: '14px', color: vars.color.neutral.n500 });
export const documentTitle = style({
  fontSize: '17px',
  fontWeight: 600,
  margin: '8px 0 4px',
  color: vars.color.neutral.n700,
});
export const documentText = style({ fontSize: '16px', lineHeight: 1.6, color: vars.color.neutral.n600 });
export const finding = style({ display: 'flex', flexDirection: 'column', gap: '10px' });
export const findingLabel = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  color: '#9a5a11',
  fontSize: '15px',
  fontWeight: 600,
});
export const findingTitle = style({
  fontSize: '21px',
  lineHeight: 1.5,
  fontWeight: 700,
  color: vars.color.neutral.n900,
  wordBreak: 'keep-all',
});
export const findingText = style({
  fontSize: '16px',
  lineHeight: 1.8,
  color: vars.color.neutral.n600,
  wordBreak: 'keep-all',
});
export const question = style({
  padding: '16px',
  borderRadius: '12px',
  background: '#f4f0fc',
  fontSize: '16px',
  lineHeight: 1.8,
  color: '#543585',
  wordBreak: 'keep-all',
});
export const questionLabel = style({ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' });
export const previewFooter = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  fontSize: '14px',
  lineHeight: 1.7,
  color: vars.color.neutral.n500,
});
export const previewLink = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  minHeight: '48px',
  padding: '12px 20px',
  borderRadius: '12px',
  border: '1px solid #ded4f4',
  background: '#f5f1fc',
  fontSize: '16px',
  fontWeight: 600,
  lineHeight: 1.5,
  color: '#624096',
  textDecoration: 'none',
  textAlign: 'center',
  transition: `background-color ${motion.normal} ease, border-color ${motion.normal} ease, transform ${motion.normal} ${motion.ease}, box-shadow ${motion.normal} ease`,
  ':focus-visible': { outline: `3px solid ${vars.color.brand.secondary}`, outlineOffset: '3px' },
  ':active': { transform: 'translateY(0) scale(0.99)' },
  '@media': {
    '(hover: hover)': {
      ':hover': {
        background: '#ece4f9',
        borderColor: '#b9a0df',
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 14px rgba(98,64,150,0.1)',
      },
    },
  },
});
export const subHeadline = style({
  fontSize: '17px',
  textAlign: 'center',
  color: vars.color.neutral.n600,
  lineHeight: 1.7,
  wordBreak: 'keep-all',
});
export const scrollIndicator = style({
  position: 'absolute',
  bottom: '8px',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '44px',
  height: '44px',
  border: 'none',
  background: 'transparent',
  color: '#8061b0',
  cursor: 'pointer',
  borderRadius: '8px',
  ':focus-visible': { outline: `2px solid ${vars.color.brand.primary}`, outlineOffset: '2px' },
});

export const reportSummary = style({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' });
const summary = style({
  padding: '16px 12px',
  borderRadius: '10px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  fontSize: '16px',
});
export const summaryMissing = style([
  summary,
  { background: vars.color.semantic.dangerBg, color: vars.color.semantic.danger },
]);
export const summaryUnclear = style([
  summary,
  { background: vars.color.semantic.warningBg, color: vars.color.semantic.warning },
]);
export const summaryDuplicate = style([
  summary,
  { background: vars.color.semantic.infoBg, color: vars.color.semantic.info },
]);
