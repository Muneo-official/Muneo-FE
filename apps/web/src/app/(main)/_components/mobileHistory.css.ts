import { media, vars } from '@muneo/design-system';
import { globalStyle, style } from '@vanilla-extract/css';

// 모바일에서는 한 건의 유형과 날짜, 업체와 상태를 두 줄로 배치한다.
export const mobileHistory = style({ '@media': { [media.mobile]: { display: 'block' } } });

globalStyle(`${mobileHistory} colgroup`, { '@media': { [media.mobile]: { display: 'none' } } });
globalStyle(`${mobileHistory} thead`, {
  '@media': {
    [media.mobile]: { position: 'absolute', width: 1, height: 1, clipPath: 'inset(50%)', overflow: 'hidden' },
  },
});
globalStyle(`${mobileHistory} tbody`, { '@media': { [media.mobile]: { display: 'block' } } });
globalStyle(`${mobileHistory} tbody tr[role]`, {
  '@media': {
    [media.mobile]: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) auto',
      alignItems: 'center',
      gap: '10px 12px',
      padding: '16px 0',
    },
  },
});
globalStyle(`${mobileHistory} tr[role] td`, {
  '@media': { [media.mobile]: { padding: 0, minWidth: 0 } },
});

export const mobileDate = style({
  '@media': { [media.mobile]: { gridArea: '1 / 2', justifySelf: 'end', color: vars.color.neutral.n500 } },
});
export const mobileType = style({ '@media': { [media.mobile]: { gridArea: '1 / 1' } } });
export const mobileVendor = style({ '@media': { [media.mobile]: { gridArea: '2 / 1' } } });
export const mobileAction = style({ '@media': { [media.mobile]: { gridArea: '2 / 2', justifySelf: 'end' } } });
