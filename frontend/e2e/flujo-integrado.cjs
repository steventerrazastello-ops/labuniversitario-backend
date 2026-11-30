const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const evidenceDir = path.resolve(__dirname, '..', 'evidencias');
const screenshotsDir = path.join(evidenceDir, 'capturas');
fs.mkdirSync(screenshotsDir, { recursive: true });

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const responses = [];
  page.on('response', (response) => {
    if (response.url().includes('/api/v1/')) {
      responses.push({ method: response.request().method(), path: new URL(response.url()).pathname, status: response.status() });
    }
  });

  const steps = [];
  try {
    await page.goto('http://localhost:4200/login', { waitUntil: 'networkidle' });

    await page.locator('#password').fill('ClaveIncorrecta!');
    await page.getByRole('button', { name: 'Ingresar al sistema' }).click();
    await page.getByText('No pudimos iniciar sesión').waitFor();
    await page.screenshot({ path: path.join(screenshotsDir, '01-login-error.png'), fullPage: true });
    steps.push({ step: 'login-error', result: 'ok', evidence: 'Se mostró un mensaje comprensible ante HTTP 401.' });

    await page.locator('#password').fill('Clave123!');
    await page.getByRole('button', { name: 'Ingresar al sistema' }).click();
    await page.waitForURL('**/panel');
    await page.getByText('LAB-A101').waitFor();
    assert((await page.locator('tbody tr').count()) === 3, 'El panel no mostró los tres laboratorios del backend.');
    await page.screenshot({ path: path.join(screenshotsDir, '02-panel-integrado.png'), fullPage: true });
    steps.push({ step: 'dashboard', result: 'ok', evidence: 'Login JWT y catálogo real de tres laboratorios.' });

    await page.getByRole('link', { name: '+ Nueva reserva', exact: true }).click();
    await page.waitForURL('**/reservas/nueva');
    await page.getByRole('button', { name: 'Verificar disponibilidad' }).click();
    await page.getByText('Horario disponible').waitFor();
    await page.getByRole('button', { name: 'Enviar solicitud' }).click();
    await page.getByText('Reserva registrada').waitFor();
    await page.screenshot({ path: path.join(screenshotsDir, '03-reserva-registrada.png'), fullPage: true });
    steps.push({ step: 'reservation', result: 'ok', evidence: 'Disponibilidad consultada y reserva creada de extremo a extremo.' });

    await page.getByRole('link', { name: 'I Incidencias', exact: true }).click();
    await page.waitForURL('**/incidencias');
    await page.getByRole('button', { name: 'Registrar incidencia' }).click();
    await page.getByText('Reporte enviado').waitFor();
    await page.getByText(/Incidencia INC-/).waitFor();
    await page.screenshot({ path: path.join(screenshotsDir, '04-incidencia-registrada.png'), fullPage: true });
    steps.push({ step: 'incident', result: 'ok', evidence: 'Incidencia creada y añadida al listado real.' });

    const report = {
      executedAt: new Date().toISOString(),
      baseUrl: 'http://localhost:4200',
      apiUrl: 'http://localhost:8080/api/v1',
      status: 'passed',
      steps,
      responses,
      secretsIncluded: false,
    };
    fs.writeFileSync(path.join(evidenceDir, 'resultado-flujo-integrado.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } catch (error) {
    await page.screenshot({ path: path.join(screenshotsDir, 'fallo-inesperado.png'), fullPage: true });
    throw error;
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
