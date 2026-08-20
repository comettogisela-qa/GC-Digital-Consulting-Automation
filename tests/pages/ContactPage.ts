import { type Locator, type Page } from '@playwright/test';

export class ContactPage {
  readonly page: Page;

  readonly nameInput: Locator;
  readonly companyInput: Locator;
  readonly emailInput: Locator;
  readonly serviceSelect: Locator;
  readonly messageInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.nameInput = page.getByRole('textbox', {
      name: 'Nombre *',
    });

    this.companyInput = page.getByRole('textbox', {
      name: 'Empresa',
    });

    this.emailInput = page.getByRole('textbox', {
      name: 'Email *',
    });

    this.serviceSelect = page.getByLabel(
      'Servicio de interés *'
    );

    this.messageInput = page.getByRole('textbox', {
      name: '¿En qué podemos ayudarte? *',
    });

    this.submitButton = page.getByRole('button', {
      name: 'Enviar consulta',
    });
  }

  async goto() {
  await this.page.goto('/#contacto', {
    waitUntil: 'domcontentloaded',
  });
}

  async fillForm(data: {
    name: string;
    company: string;
    email: string;
    service: string;
    message: string;
  }) {
    await this.nameInput.fill(data.name);

    await this.companyInput.fill(data.company);

    await this.emailInput.fill(data.email);

    await this.serviceSelect.selectOption({
      label: data.service,
    });

    await this.messageInput.fill(data.message);
  }

  async submit() {
    await this.submitButton.click();
  }
}