import { test, expect } from '@playwright/test';

test('la página principal carga correctamente', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);

  await expect(page).toHaveTitle(/GC Digital Consulting/i);

  const mainHeading = page.getByRole('heading', {
    name: 'Transformación Digital para PyMEs',
    level: 1,
  });

  await expect(mainHeading).toBeVisible();

  const servicesButton = page.getByRole('link', {
    name: 'Conocer nuestros servicios',
  });

  await expect(servicesButton).toBeVisible();
  
});