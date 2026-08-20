import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage';
import { validContactData } from '../data/contactData';

test('DEMO - envío exitoso del formulario de contacto', async ({ page }) => {

  await test.step('Abrir formulario de contacto', async () => {
  await page.goto('/', {
    waitUntil: 'domcontentloaded',
  });

  // Solo para la demo: evita recorrer toda la página con scroll suave.
  await page.addStyleTag({
    content: `
      html {
        scroll-behavior: auto !important;
      }
    `,
  });

  const contactSection = page.locator('#contacto');

  await contactSection.scrollIntoViewIfNeeded();

  await page.waitForTimeout(1000);

  });

  await test.step('Preparar mock de respuesta exitosa', async () => {
    await page.route('**/api/contact', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Consulta recibida correctamente',
        }),
      });
    });
  });

  const form = new ContactPage(page);

  await test.step('Completar nombre', async () => {
    await form.nameInput.pressSequentially(
      validContactData.name,
      { delay: 90 }
    );

    await page.waitForTimeout(500);
  });

  await test.step('Completar empresa', async () => {
    await form.companyInput.pressSequentially(
      validContactData.company,
      { delay: 90 }
    );

    await page.waitForTimeout(500);
  });

  await test.step('Completar email', async () => {
    await form.emailInput.pressSequentially(
      validContactData.email,
      { delay: 70 }
    );

    await page.waitForTimeout(500);
  });

  await test.step('Seleccionar servicio de interés', async () => {
    await form.serviceSelect.selectOption({
      label: validContactData.service,
    });

    await page.waitForTimeout(800);
  });

  await test.step('Completar mensaje', async () => {
    await form.messageInput.pressSequentially(
      validContactData.message,
      { delay: 55 }
    );

    await page.waitForTimeout(700);
  });

  const requestPromise = page.waitForRequest(
    request =>
      request.url().endsWith('/api/contact') &&
      request.method() === 'POST'
  );

  await test.step('Enviar consulta', async () => {
    await form.submit();

    await requestPromise;

    await page.waitForTimeout(1000);
  });

  await test.step('Validar mensaje de éxito', async () => {
    await expect(
      page.getByText(
        'Recibimos tu consulta y nos comunicaremos con vos.'
      )
    ).toBeVisible();

    await page.waitForTimeout(2500);
  });

});