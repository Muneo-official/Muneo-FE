import { expect, type Page, test } from '@playwright/test';

test.use({ storageState: 'playwright/.auth/user.json', contextOptions: { reducedMotion: 'reduce' } });
test.setTimeout(90_000);
test.beforeEach(async ({ request }) => {
  await request.delete('/api/v1/risk-detector/risk-new/feedback');
});

async function startDiagnosis(page: Page) {
  await page.route('**/api/v1/risk-detector/analyze', async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.report.process_sections = [
      {
        id: 'bathroom',
        process: '욕실',
        display_name: '욕실 공사',
        items: [
          {
            id: 'waterproof',
            title: '방수 공사 누락',
            status: '누락',
            description: '방수 공사 범위가 견적서에 없어요.',
            guide: '바닥과 벽면 방수 비용이 포함되어 있나요?',
          },
          {
            id: 'tile',
            title: '타일 규격 불분명',
            status: '불분명',
            description: '사용할 타일의 규격을 확인해 주세요.',
            guide: '타일의 재질과 크기를 알려 주세요.',
          },
          {
            id: 'transport',
            title: '운반비 중복',
            status: '중복',
            description: '별도 운반비와 겹치는지 확인해 주세요.',
            guide: '항목별 운반비 내역을 알려 주세요.',
          },
        ],
      },
    ];
    await route.fulfill({ response, json: body });
  });
  await page.goto('/analysis');
  for (const [id, option] of Object.entries({
    spaceType: '아파트',
    elevator: '있음',
    region: '비수도권',
    buildingAge: '10~20년',
  })) {
    await page.locator('#' + id).click();
    await page.getByRole('option', { name: option, exact: true }).click();
  }
  await page.getByLabel('면적 (평)').fill('25');
  await page.getByLabel('방 개수').fill('3');
  await page.getByLabel('층수').fill('5');
  await page.getByLabel('업체명').fill('QA 업체');
  await page
    .getByLabel('견적서 파일', { exact: true })
    .setInputFiles({ name: 'qa.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 qa') });
  const analyze = page.waitForRequest((request) => request.url().endsWith('/api/v1/risk-detector/analyze'));
  await page.getByRole('button', { name: '분석 시작' }).click();
  expect((await analyze).postData()).toContain('지방');
  await expect(page.getByRole('heading', { name: '견적서 진단 결과' })).toBeVisible({ timeout: 30_000 });
}

test('진단 요약·공정 접힘·저장 후 피드백·다음 행동과 로컬 캐시가 이어진다', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await startDiagnosis(page);
  const toggle = page.getByRole('button', { name: /욕실 공사.*누락 1건.*불분명 1건.*중복 1건/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByText('방수 공사 범위가 견적서에 없어요.', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('region', { name: '이 진단이 도움이 되었나요?' })).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath('diagnosis-desktop.png'), fullPage: true });
  await page.getByRole('link', { name: '진단 근거 보기' }).first().click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText('방수 공사 범위가 견적서에 없어요.')).toBeVisible();
  await page.getByRole('button', { name: '저장하기', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: '진단 결과를 저장했어요' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: '도움이 됐어요' }).click();
  await dialog.getByRole('button', { name: '의견 보내기' }).click();
  await expect(dialog.getByRole('link', { name: '저장한 결과 보기' })).toHaveAttribute('href', '/history/risk-new');
  await page.screenshot({ path: testInfo.outputPath('save-complete-desktop.png'), fullPage: true });
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          new Promise((resolve) => {
            const request = indexedDB.open('muneo-history-cache', 1);
            request.onsuccess = () => {
              const db = request.result;
              const read = db.transaction('results').objectStore('results').get('1:risk-new');
              read.onsuccess = () => {
                resolve(read.result?.data?.kind);
                db.close();
              };
            };
          })
      )
    )
    .toBe('risk');
  await dialog.getByRole('button', { name: '다른 견적서 진단' }).click();
  await expect(page.getByLabel('업체명')).toBeVisible();
  await expect(dialog).toHaveCount(0);
});

test('저장 실패 시 보고서를 유지하고 재시도 후 피드백을 건너뛸 수 있다', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await startDiagnosis(page);
  let saves = 0;
  await page.route('**/api/v1/risk-detector/save', async (route) => {
    if (++saves === 1) await route.fulfill({ status: 422, json: { message: '저장 실패' } });
    else await route.continue();
  });
  await page.getByRole('button', { name: '저장하기', exact: true }).click();
  await expect(page.getByRole('alert').filter({ hasText: '저장에 실패' })).toContainText('저장에 실패');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: '저장하기', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: '진단 결과를 저장했어요' });
  await expect(dialog).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('feedback-mobile.png'), fullPage: true });
  await dialog.getByRole('button', { name: '다음에 할게요' }).click();
  await expect(dialog.getByRole('button', { name: '다른 견적서 진단' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: '저장한 결과 보기' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  expect(saves).toBe(2);
});

test('랜딩 예시와 업체명 중심 이력을 표시한다', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.getByRole('link', { name: /진단 보고서 전체 보기/ })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('landing-desktop.png'), fullPage: true });
  for (const path of ['/home', '/history']) {
    await page.goto(path);
    await expect(page.getByRole('columnheader', { name: '업체명' })).toBeVisible();
    await expect(page.getByText('A업체', { exact: true })).toBeVisible();
    await expect(page.getByText('직접 만든 가견적', { exact: true })).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath(`${path.slice(1)}-desktop.png`), fullPage: true });
    const history = page.getByRole('region', { name: '분석 이력 목록' });
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() => history.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
      await expect(history.getByText('A업체', { exact: true })).toBeVisible();
      await history.screenshot({ path: testInfo.outputPath(`${path.slice(1)}-${width}.png`) });
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
  }
});

async function startEstimate(page: Page, path = '/estimate') {
  await page.goto(path);
  for (const name of ['비수도권', '아파트']) await page.getByRole('button', { name, exact: true }).click();
  await page.getByLabel('전용 면적').fill('25');
  for (const name of ['방 개수', '화장실 개수'])
    await page.getByRole('group', { name, exact: true }).getByRole('button', { name: '2개', exact: true }).click();
  await page.getByRole('button', { name: '다음 단계' }).click();
  await page.getByRole('button', { name: '부분 시공', exact: true }).click();
}

async function finishConditions(page: Page) {
  await page.getByRole('button', { name: '다음 단계' }).click();
  for (const name of ['10년 이하', '있음', '공실', '가능', '미정'])
    await page.getByRole('button', { name, exact: true }).click();
  await page.getByLabel('층수').fill('5');
  await page.getByRole('button', { name: '다음 단계' }).click();
}

for (const legacy of [false, true]) {
  test(`거실 한 면의 실제 면적을 전송하고 ${legacy ? '구버전 전체 비용을 숨긴다' : '단가 계산 결과를 표시한다'}`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route('**/api/v1/estimates/generate', async (route) => {
      const input = route.request().postDataJSON();
      expect(input.도배.상세범위).toEqual([{ 공간: '거실', 시공면: '벽 한 면', 면적_m2: 8.4 }]);
      expect(input.지역).toBe('지방');
      const amount = legacy ? 12340000 : 314000;
      const range = { 최소: amount, 중간: amount, 최대: amount };
      await route.fulfill({
        json: {
          ...(legacy ? {} : { 상세_산정_버전: 1 }),
          총_견적_범위: range,
          공종별_단가_범위: { 도배: range },
          공종별_항목_명세: {
            도배: [
              {
                description: '자재비 (8.4㎡)',
                amount_range: { 최소: 84000, 중간: 84000, 최대: 84000 },
                등장_사례_수: 3,
              },
              { description: '인건비', amount_range: { 최소: 200000, 중간: 200000, 최대: 200000 }, 등장_사례_수: 3 },
              { description: '운송비', amount_range: { 최소: 30000, 중간: 30000, 최대: 30000 }, 등장_사례_수: 3 },
            ],
          },
          보정_적용: ['실제 시공 면적 8.4㎡ × 같은 자재의 사례 단가'],
          선택_공종: ['도배'],
          시공범위: '부분',
          참고_사례_수: 3,
          참고_사례: [],
          검색_쿼리: '',
        },
      });
    });
    await startEstimate(page);
    await page.getByRole('button', { name: /도배.*벽면/ }).click();
    for (const name of ['실크벽지', '부분 도배', '거실', '벽 한 면', '미포함'])
      await page.getByRole('button', { name, exact: true }).click();
    await page.getByLabel('거실 실제 시공 면적 (㎡)').fill('8.4');
    await finishConditions(page);
    await expect(page.getByText('벽 한 면 · 8.4㎡', { exact: true })).toBeVisible({ timeout: 30000 });
    if (legacy) {
      await expect(page.getByText('현장 견적 확인 후 총액 안내')).toBeVisible();
      await expect(page.getByText('1,234만원')).toHaveCount(0);
    } else {
      await expect(page.getByText('31만원', { exact: true }).first()).toBeVisible();
      await expect(page.getByText('3만원', { exact: true })).toBeVisible();
      await expect(page.getByText('3만원 ~ 3만원', { exact: true })).toHaveCount(0);
      await expect(page.getByText('인건비', { exact: true })).toHaveCount(1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({
      path: testInfo.outputPath(`wallpaper-${legacy ? 'unpriced' : 'priced'}-mobile.png`),
      fullPage: true,
    });
  });
}

test('타일 조건을 전송하고 사례 부족 결과의 총액을 현장 견적으로 안내한다', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('**/api/v1/estimates/generate', async (route) => {
    expect(route.request().postDataJSON().욕실).toMatchObject({
      개수: 2,
      시공범위: '타일 교체',
      타일상세: { 재질: '포세린', 규격: '600×600', 원산지: '국산', 면적_m2: 20 },
    });
    await route.fulfill({
      json: {
        상세_산정_버전: 1,
        공종별_단가_범위: {},
        공종별_항목_명세: { 욕실: [] },
        현장_견적_필요: { 욕실: '같은 재질·규격·원산지의 사례가 부족해 현장 견적이 필요해요.' },
        데이터_부족_공종: ['욕실'],
        보정_적용: [],
        선택_공종: ['욕실'],
        참고_사례_수: 2,
        참고_사례: [],
        검색_쿼리: '',
      },
    });
  });
  await startEstimate(page);
  await page.getByRole('button', { name: /욕실.*타일, 도기/ }).click();
  await page.getByRole('button', { name: /욕실.*입력 필요/ }).click();
  for (const name of ['중형(1~2평)', '타일 교체', '포세린', '600×600', '국산'])
    await page.getByRole('button', { name, exact: true }).click();
  await page.getByLabel('타일 실제 시공 면적 (㎡)').fill('20');
  await page.screenshot({ path: testInfo.outputPath('tile-input-mobile.png'), fullPage: true });
  await finishConditions(page);
  await expect(page.getByText('현장 견적 확인 후 총액 안내')).toBeVisible({ timeout: 30000 });
  await expect(page.getByText('포세린 · 600×600mm · 국산 · 20㎡')).toBeVisible();
  await expect(page.getByText('같은 재질·규격·원산지의 사례가 부족해 현장 견적이 필요해요.')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('저장 팝업 위의 점검 안내를 닫고 피드백을 재시도할 수 있다', async ({ page }) => {
  await startDiagnosis(page);
  await page.getByRole('button', { name: '저장하기', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: '진단 결과를 저장했어요' });
  await dialog.getByRole('button', { name: '도움이 됐어요' }).click();
  let attempts = 0;
  await page.route('**/api/v1/risk-detector/risk-new/feedback', async (route) => {
    if (route.request().method() === 'PUT' && attempts++ === 0)
      await route.fulfill({ status: 503, json: { message: '점검 중' } });
    else await route.continue();
  });
  await dialog.getByRole('button', { name: '의견 보내기' }).click();
  await expect(page.getByRole('dialog', { name: '문어에 잠시 연결할 수 없어요' })).toBeVisible();
  await page.getByRole('button', { name: '입력 화면으로 돌아가기' }).click();
  await dialog.getByRole('button', { name: '의견 보내기' }).click();
  await expect(dialog.getByRole('link', { name: '저장한 결과 보기' })).toBeVisible();
});
