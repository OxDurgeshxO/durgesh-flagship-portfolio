import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

// The test server does not send public/_headers, so add the real policy to the page here.
const POLICY = fs
  .readFileSync(path.join(process.cwd(), 'public', '_headers'), 'utf-8')
  .match(/Content-Security-Policy: (.+)/)![1]
  .trim();

test.describe('Features the security headers block', () => {
  test('Component Lab colours code without WebAssembly and has one main heading', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    await page.route('**/lab/components', async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': POLICY } });
    });

    await page.goto('/lab/components');
    await expect(page.locator('.shiki span[style]').first()).toBeAttached({ timeout: 15000 });
    await expect(page.locator('h1')).toHaveCount(1);
    expect(errors.filter((text) => /WebAssembly|CompileError/.test(text))).toEqual([]);
  });

  test('Skillverse hides Code IDE and Voice Chat', async ({ page }) => {
    await page.goto('/skillverse/index.html', { waitUntil: 'domcontentloaded' });
    for (const id of ['btn-open-ide', 'btn-voice-chat']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
      await expect(page.locator(`#${id}`)).toHaveCSS('display', 'none');
    }
    await expect(page.locator('#btn-send-dialogue')).not.toHaveCSS('display', 'none');
  });
});
