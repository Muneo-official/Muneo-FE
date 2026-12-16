import { expect, type Page, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });
test.setTimeout(90_000);

async function holdDashboard(page: Page) {
  let release: () => void = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(
    (url) => url.pathname === '/home' && url.searchParams.has('_rsc'),
    async (route) => {
      const response = await route.fetch();
      await held;
      await route.fulfill({ response });
    }
  );
  return release;
}

for (const modal of [false, true]) {
  test(`${modal ? '모바일 팝업' : '전용 로그인'}에서 완료 카드가 유지되다가 대시보드로 이어진다`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: modal ? 390 : 1440, height: 1000 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(modal ? '/' : '/login');
    if (modal) await page.getByRole('link', { name: '로그인', exact: true }).click();
    const release = await holdDashboard(page);
    try {
      await page.getByPlaceholder('name@example.com').fill('tester@muneo.test');
      await page.getByPlaceholder('비밀번호를 입력하세요').fill('Correct123');
      await page.getByRole('button', { name: '로그인', exact: true }).click();
      await expect(page.getByRole('heading', { name: '로그인했어요' })).toBeVisible();
      await expect(page.locator('form')).toHaveAttribute('inert', '');
      await expect(page.getByRole('status')).toContainText('대시보드를 준비하고 있어요.');
      await page.locator('[data-auth-progress]').evaluate(async (element) => {
        await Promise.all(element.getAnimations().map((animation) => animation.finished));
      });
      await page.screenshot({ path: testInfo.outputPath('login-complete.png') });
    } finally {
      release();
    }
    await expect(page).toHaveURL('/home');
    await expect(page.getByRole('heading', { name: /안녕하세요,.*문어테스터/ })).toBeVisible();
    await expect(page.locator('[data-auth-progress]')).toHaveCount(0);
    await page.screenshot({ path: testInfo.outputPath('dashboard-ready.png') });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test.describe('인증된 화면 준비', () => {
  test.use({ storageState: 'playwright/.auth/user.json' });
  test('인증과 이력 응답이 늦어도 대시보드 구조를 먼저 표시한다', async ({ page, context }, testInfo) => {
    await context.addCookies(
      ['e2e_slow_session', 'e2e_slow_data'].map((name) => ({ name, value: '1', domain: 'localhost', path: '/' }))
    );
    await page.goto('/home', { waitUntil: 'commit' });
    await expect(page.locator('[data-app-shell-loading]')).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('session-loading.png') });
    await expect(page.getByRole('navigation', { name: '주 메뉴' })).toBeVisible();
    await expect(page.locator('[data-dashboard-loading]')).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('dashboard-loading.png') });
    await expect(page.getByRole('heading', { name: /안녕하세요,.*문어테스터/ })).toBeVisible();
    await expect(page.locator('[data-dashboard-loading]')).toHaveCount(0);
  });

  test('카카오 콜백도 같은 완료 화면에서 대시보드로 이어진다', async ({ page }, testInfo) => {
    const release = await holdDashboard(page);
    try {
      await page.goto('/auth/callback/success');
      await expect(page.getByRole('heading', { name: '로그인했어요' })).toBeVisible();
      await expect(page.locator('[data-auth-progress]')).toBeVisible();
      await page.screenshot({ path: testInfo.outputPath('social-login-complete.png') });
    } finally {
      release();
    }
    await expect(page).toHaveURL('/home');
    await expect(page.getByRole('heading', { name: /안녕하세요,.*문어테스터/ })).toBeVisible();
  });

  for (const kind of ['analysis', 'estimate'] as const) {
    test(`${kind} 전체 결과를 기다릴 때 결과 카드 형태의 로딩을 표시한다`, async ({ page, context }, testInfo) => {
      await page.setViewportSize({ width: 390, height: 844 });
      const seeded = await page.request.post(`/api/v1/trials/${kind}`, {
        data:
          kind === 'analysis'
            ? {}
            : {
                공종: ['도배', '마루'],
                시공범위: '전체',
                공간유형: '아파트',
                평수: 25,
                방개수: 3,
                지역: '서울',
                건물연식: '10~20년',
                자재등급: '중급',
                철거여부: '없음',
                층수: 5,
                엘리베이터: '있음',
                트럭접근: '가능',
                거주중공사: '공실',
                공사시기: '미정',
              },
      });
      expect(seeded.ok()).toBe(true);
      await context.addCookies([{ name: 'e2e_slow_data', value: '1', domain: 'localhost', path: '/' }]);
      await page.goto(`/${kind}/trial`, { waitUntil: 'commit' });
      await expect(page.locator('[data-result-loading]')).toBeVisible();
      await page.screenshot({ path: testInfo.outputPath('result-loading.png') });
      await expect(page.locator('[data-result-loading]')).toHaveCount(0);
      await expect(page.getByText('잠겨 있던 결과를 모두 열었어요.')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  }
});
