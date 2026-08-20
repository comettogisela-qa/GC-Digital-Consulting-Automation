import { test, expect } from '@playwright/test';
import { NavbarComponent } from '../pages/NavbarComponent';
import { navigationCases } from '../data/navigationData';

test.skip(
  ({ isMobile }) => !isMobile,
  'Tests exclusivos del layout mobile'
);


test('el menú mobile se abre correctamente', async ({ page }) => {
  await page.goto('/');

  const navbar = new NavbarComponent(page);

  await expect(navbar.mobileMenuButton).toBeVisible();

  await navbar.openMobileMenu();

  await expect(navbar.link('Inicio')).toBeVisible();
  await expect(navbar.link('Servicios')).toBeVisible();
  await expect(navbar.link('Contacto')).toBeVisible();
});

for (const navigationCase of navigationCases) {
  test(
    `el enlace ${navigationCase.name} del menú mobile navega a su sección`,
    async ({ page }) => {
      await page.goto('/');

      const navbar = new NavbarComponent(page);

      await navbar.openMobileMenu();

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