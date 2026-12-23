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

test('project shortcuts reach working previews, and Escape returns focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', {name:'Selected projects'}).click();
  await expect(page.locator('#work-heading')).toBeInViewport();
  const trigger = page.getByRole('button', {name:'View case study'});
  await trigger.click();
  const modal = page.getByRole('dialog', {name:'MacTrace'});
  await expect(modal).toBeVisible();
  await expect.poll(() => modal.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(modal).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.getByRole('button', {name:'Watch demo'}).click();
  await expect(page.locator('dialog video')).toHaveAttribute('src','/media/orbitlab-demo.mp4');
  await page.getByRole('button', {name:'Close preview'}).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('Caldor Fire and earlier experience open and close with keyboard', async ({ page }) => {
  await page.goto('/');
  const story = page.locator('#story summary');
  await story.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('The servers and files there became unreachable.', {exact:false})).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('.story-body')).toBeHidden();
  await page.locator('.earlier summary').click();
  await expect(page.getByRole('heading', {name:'SBM Management Services'})).toBeVisible();
});

test('old /work route redirects to the project index', async ({ page }) => {
  await page.goto('/work');
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.getByRole('heading', {name:'Selected projects'})).toBeInViewport();
  await expect(page.getByText('Sept 2022 – Present')).toBeVisible();
  await expect(page.getByRole('link', { name: /MacTrace/i })).toHaveAttribute('href', /github\.com/);
});

test.describe('touch navigation', () => {
  test.use({hasTouch:true, isMobile:true, viewport:{width:390,height:844}, reducedMotion:'reduce'});

  test('uses responsive art and retains accessible controls after rotation', async ({page}) => {
    await page.goto('/');
    for (const width of [390,844,700,701,320]) {
      await page.setViewportSize({width, height:width > 700 ? 390 : 844});
      await expect.poll(() => page.locator('.valley img').evaluate(img => (img as HTMLImageElement).currentSrc))
        .toContain(width > 700 ? 'hero.webp' : 'mobile.webp');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    await page.getByRole('button', {name:'Open menu'}).tap();
    await page.getByRole('link', {name:'Field notes'}).tap();
    await page.locator('#story summary').tap();
    await expect(page.locator('.story-body')).toBeVisible();
    await page.locator('#story summary').tap();
    await expect(page.locator('.story-body')).toBeHidden();
  });

  test('can reach work, résumé and contact on a small phone', async ({page}) => {
    await page.addInitScript(() => Object.defineProperty(navigator,'clipboard',{value:undefined}));
    await page.setViewportSize({width:320,height:568});
    await page.goto('/');
    const resume = await page.locator('nav a[target="_blank"]').getAttribute('href');
    const pdf = await page.request.get(resume!);
    expect(pdf.ok()).toBe(true);
    expect(pdf.headers()['content-type']).toContain('application/pdf');
    await page.locator('.hero a[href="#experience"]').tap();
    await expect(page.locator('#experience-heading')).toBeInViewport();
    const role = page.locator('.role').first();
    await role.locator('summary').tap();
    await expect(role.locator('ul')).toBeVisible();
    for (const section of ['capabilities','work','contact']) {
      await page.getByRole('button',{name:'Open menu'}).tap();
      await page.locator('nav a[href="#'+section+'"]').tap();
      await expect(page.locator('#'+section+'-heading')).toBeInViewport();
    }
    await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute('href','mailto:nicktperez@gmail.com');
    await page.getByRole('button',{name:'Copy email address'}).tap();
    await expect(page.getByLabel('Select the address to copy it')).toHaveValue('nicktperez@gmail.com');
    await page.getByRole('link',{name:'Back to top',exact:true}).tap();
    await expect(page.locator('#intro')).toBeInViewport();
  });
});
