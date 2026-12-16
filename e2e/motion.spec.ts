import { expect, type Page, test } from '@playwright/test';

type TransitionState = typeof window & {
  transitionCount: number;
  transitionFinished: number;
  transitionErrors: string[];
};

// 모션을 실제로 켠 상태에서 높이 전환과 내비게이션·포커스의 회귀를 확인한다.
test.use({ contextOptions: { reducedMotion: 'no-preference' } });
test.setTimeout(90_000);

async function observeTransitions(page: Page) {
  await page.addInitScript(() => {
    const start = document.startViewTransition?.bind(document);
    const state = window as TransitionState;
    state.transitionCount = 0;
    state.transitionFinished = 0;
    state.transitionErrors = [];
    if (!start) return;
    document.startViewTransition = ((...args: Parameters<typeof start>) => {
      state.transitionCount += 1;
      const transition = start(...args);
      void transition.ready.catch((error) => state.transitionErrors.push(String(error)));
      void transition.finished.then(
        () => {
          state.transitionFinished += 1;
        },
        (error) => state.transitionErrors.push(String(error))
      );
      return transition;
    }) as typeof document.startViewTransition;
  });
}

for (const width of [1440, 390, 320]) {
  test(`${width}px 보고서 링크는 밑줄 없는 충분한 크기의 버튼으로 보인다`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    expect(await page.locator('html').evaluate((element) => getComputedStyle(element).fontFamily)).toContain(
      'Pretendard'
    );
    const link = page.getByRole('link', { name: '진단 보고서 전체 보기', exact: true });
    await expect(link).toBeVisible();
    const style = await link.evaluate((element) => {
      const css = getComputedStyle(element);
      const box = element.getBoundingClientRect();
      return { decoration: css.textDecorationLine, height: box.height, width: box.width, fontSize: css.fontSize };
    });
    expect(style.decoration).toBe('none');
    expect(style.height).toBeGreaterThanOrEqual(48);
    expect(style.width).toBeGreaterThan(220);
    expect(parseFloat(style.fontSize)).toBeGreaterThanOrEqual(16);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page
      .locator('figure')
      .first()
      .screenshot({ path: testInfo.outputPath(`report-card-${width}.png`) });
  });
}

test('보고서 링크는 화면 전환 후 목적지와 뒤로 가기가 정상 동작한다', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await observeTransitions(page);
  await page.goto('/');
  await page.getByRole('link', { name: '진단 보고서 전체 보기', exact: true }).click();
  await expect(page).toHaveURL('/preview/diagnosis');
  await expect(page.getByRole('heading', { name: '견적서를 확인하면, 이런 내용을 알 수 있어요' })).toBeVisible();
  expect(await page.evaluate(() => (window as typeof window & { transitionCount: number }).transitionCount)).toBe(1);
  await expect.poll(() => page.evaluate(() => (window as TransitionState).transitionFinished)).toBe(1);
  expect(await page.evaluate(() => (window as TransitionState).transitionErrors)).toEqual([]);
  await page.goBack();
  await expect(page.getByRole('link', { name: '진단 보고서 전체 보기', exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test('공정 토글은 높이를 애니메이션하고 닫힌 내용은 접근 대상에서 제외한다', async ({ page }) => {
  await page.goto('/preview/diagnosis');
  const toggle = page.getByRole('button', { name: /철거 공사.*누락 1건/ });
  const region = page.locator('[data-collapsible]').first();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const animation = await region.evaluate(async (element) => {
    const animations = element.getAnimations();
    const start = element.getBoundingClientRect().height;
    await Promise.all(animations.map((animation) => animation.finished));
    return { count: animations.length, start, end: element.getBoundingClientRect().height };
  });
  expect(animation.count).toBeGreaterThan(0);
  expect(animation.end).toBeGreaterThan(animation.start);
  await expect(page.getByText('철거 항목에서 폐기물 처리 범위를 확인하기 어려워요.')).toBeVisible();
  await toggle.click();
  await expect(region).toHaveAttribute('inert', '');
  await expect(region).toHaveAttribute('aria-hidden', 'true');
  await expect.poll(() => region.evaluate((element) => element.getBoundingClientRect().height)).toBe(0);
});

test('로그인 팝업은 닫기 애니메이션 후 제거되고 원래 버튼으로 포커스가 돌아온다', async ({ page }) => {
  await page.goto('/');
  const login = page.getByRole('link', { name: '로그인', exact: true });
  await login.click();
  const dialog = page.getByRole('dialog', { name: '로그인', exact: true });
  await expect(dialog).toBeVisible();
  await expect.poll(() => dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  const exitStarted = await dialog.evaluate((element) => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    return element.getAnimations().some((animation) => animation.effect?.getTiming().duration === 160);
  });
  expect(exitStarted).toBe(true);
  await expect(dialog).toHaveCount(0);
  await expect(login).toBeFocused();
});

test.describe('모바일 메뉴', () => {
  test.use({ storageState: 'playwright/.auth/user.json', viewport: { width: 390, height: 844 } });
  test('열고 닫을 때 높이를 전환하고 닫힌 메뉴는 키보드 접근을 막는다', async ({ page }, testInfo) => {
    await page.goto('/home');
    const toggle = page.getByRole('button', { name: '메뉴 열기', exact: true });
    const panel = page.locator(`[id="${await toggle.getAttribute('aria-controls')}"]`);
    await toggle.click();
    await expect(page.getByRole('navigation', { name: '주 메뉴' })).toBeVisible();
    await panel.evaluate(async (element) =>
      Promise.all(element.getAnimations().map((animation) => animation.finished))
    );
    await page.screenshot({ path: testInfo.outputPath('mobile-menu-open.png') });
    await page.keyboard.press('Escape');
    await expect(panel).toHaveAttribute('inert', '');
    await expect(toggle).toBeFocused();
    await expect.poll(() => panel.evaluate((element) => element.getBoundingClientRect().height)).toBe(0);
    await toggle.click();
    await page.getByRole('navigation', { name: '주 메뉴' }).getByRole('button', { name: '내 정보' }).click();
    await expect(page).toHaveURL('/profile');
    await expect(page.getByRole('heading', { name: '내 정보', exact: true })).toBeVisible();
    await expect(panel).toHaveAttribute('inert', '');
  });
});

test.describe('모션 감소', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('설정을 존중해 스냅샷과 버튼 전환을 생략한다', async ({ page }) => {
    await observeTransitions(page);
    await page.goto('/');
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
    const link = page.getByRole('link', { name: '진단 보고서 전체 보기', exact: true });
    await expect(link).toHaveCSS('transition-duration', '1e-05s');
    await link.click();
    await expect(page).toHaveURL('/preview/diagnosis');
    expect(await page.evaluate(() => (window as typeof window & { transitionCount: number }).transitionCount)).toBe(0);
  });
});
