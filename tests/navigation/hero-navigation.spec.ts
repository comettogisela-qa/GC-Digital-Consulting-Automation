import { test, expect } from '@playwright/test';

test('el CTA de servicios navega a la sección Servicios', async ({ page }) => {
  await page.goto('/');

  const servicesLink = page.getByRole('link', {
    name: 'Conocer nuestros servicios',
  });

  await servicesLink.click();

  await expect(page).toHaveURL(/#servicios$/);

  const servicesSection = page.locator('#servicios');

  await expect(servicesSection).toBeInViewport();
});