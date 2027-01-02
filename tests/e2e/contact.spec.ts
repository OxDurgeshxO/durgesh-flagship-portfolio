import { test, expect } from '@playwright/test';

test.describe('Contact Form Interaction & Resilience', () => {
  test.beforeEach(async ({ page }) => {
    // Disable smooth scroll and motion in test runner to prevent actionability delays
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  test('Contact form renders fields and submits successfully on 200 API response', async ({ page }) => {
    // Intercept /api/contact and return 200 OK
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Message delivered.' }),
      });
    });

    await page.goto('/#contact');
    const nameInput = page.locator('#contact-name');
    await expect(nameInput).toBeVisible({ timeout: 10000 });

    // Fill form fields
    await nameInput.fill('Ada Lovelace');
    await page.locator('#contact-email').fill('ada@example.com');
    await page.locator('#contact-message').fill('Hello Durgesh, this is a test inquiry about intelligent systems engineering.');

    // Submit form
    const submitBtn = page.getByRole('button', { name: /Send Message/i });
    await expect(submitBtn).toBeVisible();
    await submitBtn.click();

    // Verify success banner and updated copy
    await expect(page.getByText('Message sent')).toBeVisible({ timeout: 10000 });
    await expect(
      page.getByText('Thank you. I read every message and will reply by email.')
    ).toBeVisible();
  });

  test('Contact form handles 429 rate limit error gracefully', async ({ page }) => {
    // Intercept /api/contact and simulate 429 Rate Limit
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 429,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Too many requests. Please wait a minute before sending another message.' }),
      });
    });

    await page.goto('/#contact');
    const nameInput = page.locator('#contact-name');
    await expect(nameInput).toBeVisible({ timeout: 10000 });

    await nameInput.fill('Rapid Sender');
    await page.locator('#contact-email').fill('rapid@example.com');
    await page.locator('#contact-message').fill('Checking rate limit handling in UI.');

    const submitBtn = page.getByRole('button', { name: /Send Message/i });
    await submitBtn.click();

    // Verify error banner displays rate limit error message
    await expect(
      page.getByText(/Too many requests/i)
    ).toBeVisible({ timeout: 10000 });
  });

  test('Contact form stops waiting when the server never answers', async ({ page }) => {
    // Keep the real 25-second limit out of the test run, but check that it was asked for.
    await page.addInitScript(() => {
      const original = AbortSignal.timeout.bind(AbortSignal);
      AbortSignal.timeout = (ms) => {
        document.documentElement.dataset.askedTimeout = String(ms);
        return original(300);
      };
    });
    await page.route('**/api/contact', () => {});

    await page.goto('/#contact');
    await page.locator('#contact-name').fill('Patient Sender');
    await page.locator('#contact-email').fill('patient@example.com');
    await page.locator('#contact-message').fill('Checking that the form gives up politely.');
    await page.getByRole('button', { name: /Send Message/i }).click();

    await expect(page.getByText(/There was no answer/i)).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /Send Message/i })).toBeEnabled();
    await expect(page.locator('#contact-message')).toHaveValue('Checking that the form gives up politely.');
    await expect(page.locator('html')).toHaveAttribute('data-asked-timeout', '25000');
  });
});
