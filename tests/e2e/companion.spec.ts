import { test, expect } from '@playwright/test';

test.describe('Robot guide', () => {
  test.beforeEach(async ({ page }) => {
    // Start from a known state: greeting already shown this session, robot not hidden.
    // Runs on every load, so reset only once per test; a reload must keep what the visitor chose.
    await page.addInitScript(() => {
      if (sessionStorage.getItem('e2e_companion_init')) return;
      sessionStorage.setItem('e2e_companion_init', '1');
      sessionStorage.setItem('cyberbot_greeted', '1');
      localStorage.removeItem('cyberbot_hidden');
    });
  });

  test('desktop: keyboard opens it, Esc closes it, quick links are real, hide is remembered', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the 3D robot is desktop-only');
    await page.goto('/');

    const robot = page.getByRole('button', { name: 'Robot guide', exact: true });
    await expect(robot).toBeVisible({ timeout: 15_000 });
    await expect(robot).toHaveAttribute('aria-expanded', 'false');

    await robot.focus();
    await page.keyboard.press('Enter');
    await expect(robot).toHaveAttribute('aria-expanded', 'true');

    const bubble = page.getByRole('region', { name: 'Robot assistant' });
    await expect(bubble.getByRole('link', { name: 'See projects' })).toHaveAttribute('href', '/#projects');
    await expect(bubble.getByRole('link', { name: 'Download résumé' })).toHaveAttribute('href', '/resume.pdf');
    await expect(bubble.getByRole('link', { name: 'Recruiter view' })).toHaveAttribute('href', '/recruiter');

    const before = await bubble.locator('p').textContent();
    await bubble.getByRole('button', { name: 'Next tip' }).click();
    await expect(bubble.locator('p')).not.toHaveText(before ?? '');

    await page.keyboard.press('Escape');
    await expect(robot).toHaveAttribute('aria-expanded', 'false');
    await expect(bubble).toBeHidden();

    await robot.click();
    await bubble.getByRole('button', { name: 'Hide robot' }).click();
    const restore = page.getByRole('button', { name: 'Show robot guide' });
    await expect(restore).toBeFocused();

    await page.reload();
    await expect(restore).toBeVisible({ timeout: 15_000 });
    await expect(robot).toHaveCount(0);
    await restore.click();
    await expect(robot).toBeVisible();
  });

  test('desktop: the first greeting closes when the visitor scrolls', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the 3D robot is desktop-only');
    // Runs after the shared setup, so the greeting shows again.
    await page.addInitScript(() => sessionStorage.removeItem('cyberbot_greeted'));
    await page.goto('/');

    const bubble = page.getByRole('region', { name: 'Robot assistant' });
    await expect(bubble).toBeVisible({ timeout: 15_000 });
    await page.mouse.wheel(0, 900);
    // Well under the 8 second auto-close.
    await expect(bubble).toBeHidden({ timeout: 2_000 });
  });

  test('desktop: no greeting when the visitor scrolls before the robot loads', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the 3D robot is desktop-only');
    await page.addInitScript(() => sessionStorage.removeItem('cyberbot_greeted'));
    await page.goto('/');
    await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 2, behavior: 'instant' }));

    const robot = page.getByRole('button', { name: 'Robot guide', exact: true });
    await expect(robot).toBeVisible({ timeout: 15_000 });
    await expect(robot).toHaveAttribute('aria-expanded', 'false');
  });

  test('mobile: nothing floats over the text, and the menu opens the accessibility panel', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'phones only');
    await page.goto('/');

    await page.getByRole('button', { name: 'Toggle navigation menu' }).click();
    const entry = page.locator('#mobile-nav-menu').getByRole('button', { name: 'Accessibility' });
    await expect(entry).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open robot guide' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Open Accessibility Panel/ })).toBeHidden();

    await entry.click();
    const panel = page.getByRole('dialog');
    await expect(panel).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
  });
});
