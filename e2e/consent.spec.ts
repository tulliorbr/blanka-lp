import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const GTM = /googletagmanager\.com\/gtm\.js\?id=GTM-NZ67L6QV/;

/** Intercepta o gtm.js e a coleta do GA (nada sai para o Google) e guarda as URLs pedidas. */
async function mockGtm(page: Page) {
  const requests: string[] = [];
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
  });
  return requests;
}

/** Lê o dataLayer: comandos do Consent Mode (arguments) e eventos do GTM ({ event }). */
function dataLayer(page: Page) {
  return page.evaluate(() => {
    const layer = (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [];
    const consent = layer
      .filter((e) => typeof e === 'object' && e !== null && 'length' in e)
      .map((args) => Array.from(args as ArrayLike<unknown>))
      .filter((args) => args[0] === 'consent');
    const events = layer.filter(
      (e): e is Record<string, unknown> =>
        typeof e === 'object' && e !== null && !('length' in e) && 'event' in e,
    );
    return { consent, events };
  });
}

/** Último estado de analytics_storage enviado ao Consent Mode. */
async function analyticsStorage(page: Page) {
  const { consent } = await dataLayer(page);
  return (consent.at(-1)?.[2] as { analytics_storage?: string } | undefined)?.analytics_storage;
}

test('o aviso aparece e o GTM começa com tudo negado antes da escolha', async ({ page }) => {
  const requests = await mockGtm(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toBeVisible();
  await expect.poll(() => requests.filter((u) => GTM.test(u)).length).toBe(1);
  const { consent, events } = await dataLayer(page);
  expect(consent).toEqual([
    ['consent', 'default', expect.objectContaining({ analytics_storage: 'denied', ad_storage: 'denied' })],
  ]);
  expect(events.filter((e) => !String(e.event).startsWith('gtm.'))).toEqual([]);
  const results = await new AxeBuilder({ page })
    .include('[aria-labelledby="consent-title"]')
    .analyze();
  expect(
    results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical'),
  ).toEqual([]);
});

test('recusar: some, continua negado e lembra a escolha', async ({ page }) => {
  await mockGtm(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Recusar' }).click();
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toBeHidden();
  await page.reload();
  await page.waitForTimeout(1500);
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toHaveCount(0);
  expect(await analyticsStorage(page)).toBe('denied');
});

test('aceitar: libera o GTM e registra WhatsApp e sinais (só a quantidade)', async ({ page }) => {
  await mockGtm(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Aceitar' }).click();
  await expect.poll(() => analyticsStorage(page)).toBe('granted');

  // Clique no WhatsApp (sem sair da página).
  await page.evaluate(() =>
    document.addEventListener('click', (e) => {
      if ((e.target as Element).closest('[data-cta]')) e.preventDefault();
    }),
  );
  await page.locator('[data-cta="hero"]').click();

  await page.locator('#quando-buscar').scrollIntoViewIfNeeded();
  const boxes = page.getByRole('checkbox');
  await boxes.nth(0).click();
  await boxes.nth(3).click();

  await expect
    .poll(async () => (await dataLayer(page)).events.map((e) => e.event))
    .toEqual(expect.arrayContaining(['whatsapp_click', 'signs_start', 'signs_checked']));
  const sent = (await dataLayer(page)).events;
  expect(sent).toContainEqual({ event: 'whatsapp_click', cta_location: 'hero' });
  expect(sent).toContainEqual({ event: 'signs_checked', signs_count: 2 });
  // Nenhum evento carrega quais sinais foram marcados.
  expect(JSON.stringify(sent)).not.toMatch(/ansiedade|repeat|persist|intense/);
});

test('"Preferências de cookies" no rodapé reabre o aviso', async ({ page }) => {
  await mockGtm(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Recusar' }).click();
  await page.getByRole('button', { name: 'Preferências de cookies' }).click();
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toBeVisible();
});
