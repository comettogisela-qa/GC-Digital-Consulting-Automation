# GC Digital Consulting - QA Automation

Suite de pruebas End-to-End desarrollada con **Playwright + TypeScript** para validar los principales flujos del sitio web de GC Digital Consulting.

🌐 Aplicación bajo prueba: https://www.gcdigitalconsulting.com.ar/

> Este repositorio contiene exclusivamente el proyecto de automatización.
> El código fuente de la aplicación se mantiene en un repositorio privado.

## Objetivo

Diseñar e implementar desde cero una suite E2E mantenible que permita validar los flujos críticos de la aplicación en distintos navegadores y dispositivos.

La automatización cubre navegación, comportamiento responsive, formulario de contacto, validaciones de API y escenarios positivos y negativos.

## Cobertura automatizada

- Smoke test de la página principal
- Navegación mediante Hero y Navbar
- Navegación desktop
- Navegación mobile
- Validaciones del formulario de contacto
- Validación de formato de email
- Escenario de envío exitoso
- Escenario de error del servidor
- Validación del request enviado al backend
- API Mocking para evitar envíos reales
- Cross-browser testing
- Responsive testing

## Browsers y dispositivos

La suite se ejecuta sobre:

- Chromium
- Firefox
- WebKit
- Mobile Chrome (Pixel 5)

## Arquitectura

El proyecto utiliza separación de responsabilidades mediante Page Object Model y Test Data.

```text
tests/
├── contact/
│   └── contact-form.spec.ts
│
├── data/
│   ├── contactData.ts
│   └── navigationData.ts
│
├── demo/
│   └── contact-demo.spec.ts
│
├── navigation/
│   ├── hero-navigation.spec.ts
│   ├── mobile-navbar.spec.ts
│   └── navbar.spec.ts
│
├── pages/
│   ├── ContactPage.ts
│   └── NavbarComponent.ts
│
└── smoke/
    └── home.spec.ts
```

### Specs

Contienen los escenarios de prueba y las assertions.

### Page Objects

Centralizan locators e interacciones reutilizables con la interfaz.

### Test Data

Separa los datos de prueba de la lógica de los tests.

## API Mocking

El formulario de contacto utiliza el endpoint:

```text
POST /api/contact
```

Durante las pruebas automatizadas, Playwright intercepta esta request para evitar el envío de emails reales.

Se validan distintos escenarios:

```text
HTTP 200 → envío exitoso
HTTP 500 → error del servidor
```

También se valida el body enviado al backend.

## Sincronización de requests

Para evitar condiciones de carrera durante el envío del formulario, la espera de la request se configura antes de realizar el submit:

```ts
const requestPromise = page.waitForRequest(
  request =>
    request.url().endsWith('/api/contact') &&
    request.method() === 'POST'
);

await form.submit();

const request = await requestPromise;
```

Esto permite validar de forma confiable el request generado por la aplicación.

## Ejecución

Instalar dependencias:

```bash
npm install
```

Instalar navegadores Playwright:

```bash
npx playwright install
```

### Chromium

```bash
npm run test:e2e:chromium
```

### Mobile Chrome

```bash
npm run test:e2e:mobile
```

### Regresión cross-browser completa

```bash
npm run test:e2e
```

### UI Mode

```bash
npm run test:e2e:ui
```

### Debug

```bash
npm run test:e2e:debug
```

### Reporte HTML

```bash
npm run test:e2e:report
```

## Ejecución contra diferentes ambientes

Por defecto, la suite ejecuta contra:

```text
https://www.gcdigitalconsulting.com.ar
```

También es posible indicar otra URL mediante la variable de entorno `BASE_URL`.

Ejemplo en PowerShell:

```powershell
$env:BASE_URL="https://staging.example.com"
npm run test:e2e:chromium
```

Esto permite reutilizar la misma suite en diferentes ambientes sin modificar los tests.

## Demo visual

El proyecto incluye un test específico para demostración:

```text
tests/demo/contact-demo.spec.ts
```

Este test utiliza escritura progresiva y pausas visuales para mostrar el flujo de automatización de forma clara.

No forma parte de la regresión normal.

Para ejecutarlo:

```powershell
$env:PLAYWRIGHT_DEMO="true"
npm run test:e2e:demo
```

Al finalizar:

```powershell
Remove-Item Env:PLAYWRIGHT_DEMO
```

## Resultados

Última regresión local completa:

```text
88 tests
60 passed
28 skipped
0 failed
```

Los tests omitidos corresponden a escenarios específicos de desktop o mobile que se excluyen intencionalmente según el proyecto ejecutado.

## Tecnologías

- Playwright
- TypeScript
- Node.js
- Page Object Model
- API Mocking
- E2E Testing
- Cross-browser Testing
- Responsive Testing
- Git
- GitHub Actions

## CI/CD

La suite está preparada para ejecutarse automáticamente mediante GitHub Actions.

El pipeline realizará:

1. Checkout del repositorio
2. Configuración de Node.js
3. Instalación de dependencias
4. Instalación de navegadores Playwright
5. Ejecución de la regresión E2E
6. Generación del reporte HTML
7. Publicación de evidencias de fallos

## Autor

**Gisela Cometto**  
QA Engineer · Functional Analyst · Automation QA