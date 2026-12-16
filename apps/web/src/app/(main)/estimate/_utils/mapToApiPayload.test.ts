import { describe, expect, it } from 'vitest';
import { mapToApiPayload } from './mapToApiPayload';
import { type ProcessId, type Step1Data, type Step3Data } from '../_types';

const STEP1: Step1Data = { region: '수도권', spaceType: '아파트', area: 30, roomCount: '3개', bathroomCount: '2개' };

const STEP3: Step3Data = {
  buildingAge: '10~20년 이하',
  elevator: '있음',
  floor: 5,
  occupancy: '공실',
  truckAccess: '가능',
  constructionTiming: '미정',
};

const buildPayload = (selectedProcesses: ProcessId[]) =>
  mapToApiPayload(STEP1, { mode: 'partial', selectedProcesses }, STEP3, {});

describe('mapToApiPayload — 창호/도어 공종', () => {
  it('창호(샷시)만 고르면 "창호"만 보낸다', () => {
    expect(buildPayload(['sash']).공종).toEqual(['창호']);
  });

  it('도어만 고르면 "도어"만 보낸다', () => {
    expect(buildPayload(['door']).공종).toEqual(['도어']);
  });

  it('둘 다 고르면 "창호"와 "도어"를 함께 보낸다', () => {
    expect(buildPayload(['sash', 'door']).공종).toEqual(['창호', '도어']);
  });
});

describe('화장실 개수와 선택한 공정 반영', () => {
  it('기본 정보의 화장실 개수를 욕실 API에 전달하고 교체 안함도 허용한다', () => {
    const result = mapToApiPayload(STEP1, { mode: 'partial', selectedProcesses: ['bathroom'] }, STEP3, {
      bathroom: { bathroomSize: '중형(1~2평)', bathroomTileGrade: '일반', sanitaryWare: [] },
    });
    expect(result.욕실).toMatchObject({ 개수: 2, 도기교체: '없음' });
  });
  it('욕실을 해제하면 이전 상세값을 전송하지 않는다', () => {
    const result = mapToApiPayload(STEP1, { mode: 'partial', selectedProcesses: ['door'] }, STEP3, {
      bathroom: { sanitaryWare: [] },
    });
    expect(result.욕실).toBeUndefined();
  });
});

describe('실제 시공 면적과 자재 상세 조건', () => {
  it('선택한 공간의 면적만 전송하고 해제한 공간의 이전 면적은 제외한다', () => {
    const result = mapToApiPayload(STEP1, { mode: 'partial', selectedProcesses: ['wallpaper'] }, STEP3, {
      wallpaper: {
        wallpaperType: '실크벽지',
        wallpaperScope: '부분 도배',
        underpaperWork: '미포함',
        partialRooms: ['거실'],
        partialAreas: { 거실: { surface: '벽 한 면', area: 8.4 }, 주방: { surface: '천장만', area: 12 } },
      },
    });
    expect(result.도배?.상세범위).toEqual([{ 공간: '거실', 시공면: '벽 한 면', 면적_m2: 8.4 }]);
  });
  it('타일 면적은 욕실 개수와 별도로 입력된 합계를 전송한다', () => {
    const bathroom = {
      bathroomScope: '타일 교체',
      tileDetailsEnabled: true,
      tileMaterial: '포세린',
      tileDimension: '600×600',
      tileOrigin: '국산',
      tileArea: 20,
    } as const;
    const result = mapToApiPayload(STEP1, { mode: 'partial', selectedProcesses: ['bathroom'] }, STEP3, { bathroom });
    expect(result.욕실).toMatchObject({
      개수: 2,
      시공범위: '타일 교체',
      방수포함: '없음',
      타일상세: { 재질: '포세린', 규격: '600×600', 원산지: '국산', 면적_m2: 20 },
    });
    expect(
      mapToApiPayload(STEP1, { mode: 'partial', selectedProcesses: ['bathroom'] }, STEP3, {
        bathroom: { ...bathroom, tileDetailsEnabled: false, bathroomScope: '전면 리모델링' },
      }).욕실?.타일상세
    ).toBeUndefined();
  });
});
