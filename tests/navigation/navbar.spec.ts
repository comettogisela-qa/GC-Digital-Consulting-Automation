import { test, expect } from '@playwright/test';
import { NavbarComponent } from '../pages/NavbarComponent';
import { navigationCases } from '../data/navigationData';

test.skip(
  ({ isMobile }) => isMobile,
  'Tests exclusivos del layout desktop'
);

test('el Navbar muestra los enlaces principales', async ({ page }) => {
  await page.goto('/');

  const navbar = new NavbarComponent(page);

  await expect(navbar.navbar).toBeVisible();

  await expect(navbar.link('Inicio')).toBeVisible();
  await expect(navbar.link('Nosotros')).toBeVisible();
  await expect(navbar.link('Servicios')).toBeVisible();
  await expect(navbar.link('Método GC 360°')).toBeVisible();
  await expect(navbar.link('Equipo')).toBeVisible();
  await expect(navbar.link('Contacto')).toBeVisible();
});

for (const navigationCase of navigationCases) {
  test(
    `el enlace ${navigationCase.name} navega a su sección`,
    async ({ page }) => {
      await page.goto('/');

      const navbar = new NavbarComponent(page);

      const link = navbar.link(navigationCase.name);

      await link.click();

      await expect(page).toHaveURL(
        new RegExp(`${navigationCase.hash}$`)
      );

      const section = page.locator(navigationCase.hash);

      await expect(section).toBeInViewport();
    }
  );
}