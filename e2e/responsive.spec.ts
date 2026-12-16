import { expect, type Page, test } from '@playwright/test';

const expectNoHorizontalOverflow = async (page: Page) => {
  await expect
    .poll(() =>
      page.evaluate(() => {
        const containers = [document.documentElement, ...document.querySelectorAll('main')];
        return containers.every((element) => element.scrollWidth <= element.clientWidth + 1);
      })
    )
    .toBe(true);
};

test.use({ storageState: 'playwright/.auth/user.json', contextOptions: { reducedMotion: 'reduce' } });

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`${width}px에서 주요 페이지가 가로로 넘치지 않는다`, async ({ page }, testInfo) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 844 });
    for (const path of [
      '/',
      '/login',
      '/signup',
      '/home',
      '/estimate',
      '/analysis',
      '/history',
      '/profile',
      '/history/est-1',
      '/history/risk-1',
      '/preview/diagnosis',
      '/maintenance',
    ]) {
      await page.goto(path);
      await expect(page).toHaveURL(path);
      await expect(page.locator('body')).not.toContainText('Application error');
      await expect(page.locator('body')).not.toContainText('불러오지 못했습니다');
      await expectNoHorizontalOverflow(page);
      if (width === 390) {
        await page.screenshot({
          path: testInfo.outputPath(`${path.replaceAll('/', '-') || 'landing'}.png`),
          fullPage: true,
        });
      }
    }
  });
}

test('모바일 메뉴는 열기, Escape 닫기, 페이지 이동이 가능하다', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/home');
  const menu = page.getByRole('navigation', { name: '주 메뉴' });
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: '메뉴 열기', exact: true }).click();
  await expect(menu).toBeVisible();
  await menu.getByRole('button', { name: '가견적서 생성' }).focus();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(page.getByRole('button', { name: '메뉴 열기', exact: true })).toBeFocused();
  await page.getByRole('button', { name: '메뉴 열기', exact: true }).click();
  await menu.getByRole('button', { name: '내 정보' }).click();
  await expect(page).toHaveURL('/profile');
  await expect(menu).toBeHidden();
  await expect(page.getByRole('heading', { name: '내 정보', exact: true })).toBeVisible();
});

test('320px에서 견적 입력과 공정 선택 후 결과까지 진행한다', async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/estimate');
  await page.getByRole('button', { name: '서울', exact: true }).click();
  await page.getByRole('button', { name: '아파트', exact: true }).click();
  await page.getByLabel('전용 면적').fill('25');
  await page
    .getByRole('group', { name: '방 개수', exact: true })
    .getByRole('button', { name: '3개', exact: true })
    .click();
  await page
    .getByRole('group', { name: '화장실 개수', exact: true })
    .getByRole('button', { name: '2개', exact: true })
    .click();
  await page.getByRole('button', { name: '다음 단계' }).click();
  await expect(page.getByRole('heading', { name: /Step 2/ })).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.getByRole('button', { name: '부분 시공', exact: true }).click();
  await page.getByRole('button', { name: /주방 싱크대/ }).click();
  await page.getByRole('button', { name: '주방 · 입력 필요', exact: true }).click();
  await page.getByRole('button', { name: 'ㄷ자', exact: true }).click();
  await page.getByRole('button', { name: '다음 단계' }).click();
  await expect(page.getByRole('heading', { name: /Step 3/ })).toBeVisible();
  await page.getByRole('button', { name: '10년 이하', exact: true }).click();
  await page.getByRole('button', { name: '있음', exact: true }).click();
  await page.getByLabel('층수').fill('5');
  await page.getByRole('button', { name: '공실', exact: true }).click();
  await page.getByRole('button', { name: '가능', exact: true }).click();
  await page.getByRole('button', { name: '미정', exact: true }).click();
  await expectNoHorizontalOverflow(page);
  await page.getByRole('button', { name: '다음 단계' }).click();
  await expect(page.getByText('총 예상 견적 범위 (부가세 별도)', { exact: true })).toBeVisible({ timeout: 30_000 });
  await expectNoHorizontalOverflow(page);
});

test('모바일 이력은 가로 스크롤 없이 업체명과 상태를 표시하고 날짜 필터를 열 수 있다', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/history');
  const table = page.getByRole('region', { name: '분석 이력 목록' });
  await expect(table).toBeVisible();
  const row = table.getByRole('button').filter({ hasText: 'A업체' });
  await expect(row.getByText('A업체', { exact: true })).toBeVisible();
  await expect(row.getByText('완료', { exact: true })).toBeVisible();
  expect(await table.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  expect(
    await row.locator('td:visible').evaluateAll((cells) => cells.every((cell) => cell.scrollWidth <= cell.clientWidth))
  ).toBe(true);
  await page.locator('button[aria-haspopup="dialog"]').click();
  await expect(page.getByRole('dialog', { name: '날짜 선택' })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});
