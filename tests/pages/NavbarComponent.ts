import { type Locator, type Page } from '@playwright/test';

export class NavbarComponent {
  readonly page: Page;
  readonly navbar: Locator;
  readonly mobileMenuButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.navbar = page.getByRole('navigation');

    this.mobileMenuButton = page.getByRole('button', {
      name: 'Abrir menú de navegación',
    });
  }

  link(name: string): Locator {
    return this.navbar.getByRole('link', {
      name,
      exact: true,
    });
  }

  async openMobileMenu() {
    await this.mobileMenuButton.click();
  }
}