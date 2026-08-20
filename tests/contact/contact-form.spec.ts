import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage';
import { validContactData } from '../data/contactData';

test.beforeEach(async ({ page }) => {
  const form = new ContactPage(page);

  await form.goto();
});

test('el formulario de contacto muestra todos sus campos', async ({ page }) => {
  const form = new ContactPage(page);

  await expect(form.nameInput).toBeVisible();
  await expect(form.companyInput).toBeVisible();
  await expect(form.emailInput).toBeVisible();
  await expect(form.serviceSelect).toBeVisible();
  await expect(form.messageInput).toBeVisible();
  await expect(form.submitButton).toBeVisible();
});

test('muestra errores al enviar el formulario vacío', async ({ page }) => {
  const form = new ContactPage(page);

  await form.submit();

  await expect(
    page.getByText('Ingresá tu nombre.')
  ).toBeVisible();

  await expect(
    page.getByText('Ingresá tu email.')
  ).toBeVisible();

  await expect(
    page.getByText('Seleccioná un servicio.')
  ).toBeVisible();

  await expect(
    page.getByText('Contanos brevemente qué')
  ).toBeVisible();
});

test('muestra error cuando el email tiene un formato inválido', async ({ page }) => {
  const form = new ContactPage(page);

  await form.emailInput.fill('email-invalido');

  await form.submit();

  await expect(
    page.getByText('Ingresá un email con formato')
  ).toBeVisible();
});

test('permite completar correctamente el formulario de contacto', async ({ page }) => {
  const form = new ContactPage(page);

  await form.fillForm(validContactData);

  await expect(form.nameInput).toHaveValue(
    validContactData.name
  );

  await expect(form.companyInput).toHaveValue(
    validContactData.company
  );

  await expect(form.emailInput).toHaveValue(
    validContactData.email
  );

  await expect(
    form.serviceSelect.locator('option:checked')
  ).toHaveText(validContactData.service);

  await expect(form.messageInput).toHaveValue(
    validContactData.message
  );
});

test('muestra mensaje de éxito al enviar una consulta válida', async ({ page }) => {

  await test.step('Preparar mock de respuesta exitosa de la API', async () => {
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
    await form.nameInput.fill(validContactData.name);
  });

  await test.step('Completar empresa', async () => {
    await form.companyInput.fill(validContactData.company);
  });

  await test.step('Completar email', async () => {
    await form.emailInput.fill(validContactData.email);
  });

  await test.step('Seleccionar servicio de interés', async () => {
    await form.serviceSelect.selectOption({
      label: validContactData.service,
    });
  });

  await test.step('Completar mensaje', async () => {
    await form.messageInput.fill(validContactData.message);
  });

  const requestPromise = page.waitForRequest(
    request =>
      request.url().endsWith('/api/contact') &&
      request.method() === 'POST'
  );

  const request = await test.step('Enviar consulta', async () => {
    await form.submit();

    return await requestPromise;
  });

  await test.step('Validar datos enviados al backend', async () => {
    const requestBody = request.postDataJSON();

    expect(requestBody).toEqual({
      name: validContactData.name,
      company: validContactData.company,
      email: validContactData.email,
      service: 'automatizacion',
      message: validContactData.message,
      website: '',
    });
  });

  await test.step('Validar mensaje de éxito', async () => {
    await expect(
      page.getByText(
        'Recibimos tu consulta y nos comunicaremos con vos.'
      )
    ).toBeVisible();
  });

});

test('muestra mensaje de error cuando falla el envío de la consulta', async ({ page }) => {
  await page.route('**/api/contact', async route => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'No fue posible enviar la consulta.',
      }),
    });
  });

  const form = new ContactPage(page);

  await form.fillForm(validContactData);

  await form.submit();

  await expect(
    page.getByText('No fue posible enviar la consulta.')
  ).toBeVisible();
});