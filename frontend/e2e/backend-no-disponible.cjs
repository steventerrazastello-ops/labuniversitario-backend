const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const evidenceDir = path.resolve(__dirname, '..', 'evidencias');
const screenshot = path.join(evidenceDir, 'capturas', '05-backend-no-disponible-final.png');

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  try {
    await page.addInitScript(() => {
      sessionStorage.setItem('labuniversitario.session', JSON.stringify({
        accessToken: 'token-de-prueba-sin-datos-sensibles',
        tokenType: 'Bearer',
        expiresAt: '2099-12-31T23:59:59Z',
        usuarioId: 1,
        nombres: 'Ana Solicitante',
        email: 'solicitante@lab.edu.pe',
        rol: 'SOLICITANTE',
      }));
    });
    await page.goto('http://localhost:4200/panel', { waitUntil: 'domcontentloaded' });
    await page.getByText('No pudimos cargar el panel').waitFor({ timeout: 15000 });
    await page.getByText(/No se pudo conectar con el servidor/).waitFor();
    await page.screenshot({ path: screenshot, fullPage: true });
    const report = {
      executedAt: new Date().toISOString(),
      status: 'passed',
      scenario: 'backend-no-disponible',
      expected: 'La interfaz conserva su estructura y ofrece un mensaje de error con acción Reintentar.',
      secretsIncluded: false,
    };
    fs.writeFileSync(path.join(evidenceDir, 'resultado-backend-no-disponible.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } catch (error) {
    await page.screenshot({ path: path.join(evidenceDir, 'capturas', `fallo-backend-no-disponible-${Date.now()}.png`), fullPage: true });
    throw error;
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
