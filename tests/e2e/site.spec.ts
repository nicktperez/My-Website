import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const routes = [
  { path: '/', title: 'Nicholas Perez | IT Systems Engineer' },
  { path: '/work', title: 'Nicholas Perez | IT Systems Engineer' },
];

const expectHealthyPage = async (page: Page, path: string, title: string) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  const response = await page.goto(path, { waitUntil: 'networkidle' });

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle(title);
  await expect(page.locator('main')).toBeVisible();
  await expect(page.locator('h1')).toHaveCount(1);
  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);

  const overflow = await page.evaluate(() => (
    document.documentElement.scrollWidth - document.documentElement.clientWidth
  ));
  expect(overflow).toBeLessThanOrEqual(0);

  const accessibility = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(accessibility.violations).toEqual([]);
};

for (const route of routes) {
  test(`${route.path} passes desktop health and accessibility checks`, async ({ page }) => {
    await expectHealthyPage(page, route.path, route.title);
  });

  test(`${route.path} passes mobile health, accessibility, and target-size checks`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await expectHealthyPage(page, route.path, route.title);

    const undersizedTargets = await page.locator('a[href], button, summary').evaluateAll((elements) => (
      elements.flatMap((element) => {
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        const visible = style.display !== 'none' && style.visibility !== 'hidden' && box.width > 0 && box.height > 0;

        if (!visible || (box.width >= 44 && box.height >= 44)) return [];
        return [{
          name: element.getAttribute('aria-label') || element.textContent?.trim() || element.tagName,
          width: Math.round(box.width * 10) / 10,
          height: Math.round(box.height * 10) / 10,
        }];
      })
    ));

    expect(undersizedTargets).toEqual([]);
  });
}

test('four time links navigate the studio and lead to accessible project content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  for (const time of ['morning', 'daytime', 'sunset', 'night']) {
    const link = page.locator('.stage nav a[href="#' + time + '"]');
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'step');
    await expect(page.locator('#' + time + ' a')).toBeInViewport();
  }
  await page.getByRole('link', { name: 'Explore projects', exact: true }).click();
  await expect(page.locator('#work-heading')).toBeInViewport();
  await expect(page.locator('.studio')).not.toBeInViewport();

  const experienceTop = await page.locator('#experience').evaluate((el) => el.getBoundingClientRect().top);
  const workTop = await page.locator('#work').evaluate((el) => el.getBoundingClientRect().top);
  expect(experienceTop).toBeLessThan(workTop);
});

test('Caldor Fire story and earlier experience disclosures open and close with keyboard', async ({ page }) => {
  await page.goto('/');

  const storySummary = page.locator('#story summary');
  await storySummary.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('The servers and files there became unreachable.', { exact: false })).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.getByText('The servers and files there became unreachable.', { exact: false })).toBeHidden();

  const earlierSummary = page.locator('.pf-earlier-roles summary');
  await earlierSummary.click();
  await expect(page.getByRole('heading', { name: 'SBM Management Services' })).toBeVisible();
});

test('old /work route redirects cleanly to homepage projects', async ({ page }) => {
  await page.goto('/work');
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.getByRole('heading', { name: 'Projects & experiments' })).toBeVisible();
});

test('career dates are immediately visible and compact project rows link to GitHub', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Sept 2022 – Present')).toBeVisible();
  await expect(page.getByRole('link', { name: /MacTrace/i })).toHaveAttribute('href', /github\.com/);
});

test.describe('touch navigation', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });

  test('keeps the active scene through rotation and opens the story by touch', async ({ page }) => {
    await page.goto('/');
    const studio = page.locator('.daylight');
    await page.locator('.stage a[href="#sunset"]').tap();
    await expect(studio).toHaveAttribute('data-scene', 'sunset');
    for (const viewport of [{ width: 844, height: 390 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await expect.poll(() => page.evaluate(() =>
        Math.abs(document.getElementById('sunset')!.getBoundingClientRect().top)
      )).toBeLessThanOrEqual(1);
      await expect(page.locator('#sunset a')).toBeInViewport();
      await expect(studio).toHaveAttribute('data-scene', 'sunset');
    }
    await page.locator('#sunset a').tap();
    await page.locator('#story summary').tap();
    await expect(page.locator('#story .pf-story-body')).toBeVisible();
    await page.locator('#story summary').tap();
    await expect(page.locator('#story .pf-story-body')).toBeHidden();
  });

  test('can reach work history, projects, résumé and contact on a small phone', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined });
    });
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/');
    const resume = await page.locator('.stage a[target="_blank"]').getAttribute('href');
    const pdf = await page.request.get(resume!);
    expect(pdf.ok()).toBe(true);
    expect(pdf.headers()['content-type']).toContain('application/pdf');
    await page.locator('#morning a').tap();
    await expect(page.locator('#experience-heading')).toBeInViewport();
    const role = page.locator('.pf-role-more').first();
    await role.locator('summary').tap();
    await expect(role.locator('ul')).toBeVisible();
    for (const section of ['capabilities', 'work', 'contact']) {
      await page.locator('.portfolio-index a[href="#' + section + '"]').tap();
      await expect(page.locator('#' + section + '-heading')).toBeInViewport();
    }
    await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute('href', 'mailto:nicktperez@gmail.com');
    await page.getByRole('button', {name: 'Copy email address'}).tap();
    const fallback = page.getByLabel('Select the address to copy it');
    await expect(fallback).toBeVisible();
    await expect(fallback).toHaveValue('nicktperez@gmail.com');
    await page.locator('.pf-footer-top').tap();
    await expect(page.locator('#morning-heading')).toBeInViewport();
  });
});
